/**
 * ThemePanel — React island for runtime theming.
 * Hue slider, color scheme toggle, density choice and a live contrast badge.
 *
 * Writes the same storage keys the pre-paint head script reads:
 *   pref-theme, pref-density, pref-hue (see BaseLayout.astro).
 * Without JS the panel simply does not render — the site keeps its defaults.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import "./ThemePanel.css";
import { worstPair } from "../lib/live-contrast";
import {
  dispatchHueChange,
  dispatchPrefChange,
  onHueChange,
  onPrefChange,
} from "../lib/theme-events";

type Scheme = "system" | "light" | "dark";
type Density = "normal" | "tight" | "comfy";

interface Props {
  /**
   * "panel" (default): full instrument — heading, hue slider, radios,
   * contrast badge. "strip": slim stacked switch column (scheme above
   * density) for the poster edge — hue lives on the canvas there, the
   * badge in the annotations.
   */
  variant?: "panel" | "strip";
  /**
   * Outline level of the panel heading. The panel is a labelled section, so
   * it always has one; where it sits decides the level. h2 as a page-level
   * instrument (nav popover), h3 under a section heading, h4 inside the docs
   * demo, which is itself an h3. Ignored by the strip variant.
   */
  headingLevel?: "h2" | "h3" | "h4";
  /**
   * Accessible name of the whole control group. Several instances coexist on
   * one page (nav popover, poster strip, two docs demos), and with the same
   * name they are that many indistinguishable groups of "Color scheme" and
   * "Density" in a screen reader's region and form listing. Give every
   * instance beyond the primary one a name that says where it sits.
   *
   * It does not change the visible heading, which stays the short mark the
   * design asks for. A non-default name is applied to the group itself as
   * aria-label, in place of the heading reference: aria-labelledby would win
   * over it and give every panel the same name again.
   */
  label?: string;
}

const DEFAULT_HUE = 220;

let modeTransitionTimer = 0;

/**
 * Opens the brief page-wide transition window for discrete mode switches
 * (scheme, density) — see the data-mode-transition rule in global.css.
 * Transient animation helper, not theming state: the attribute lives only
 * for the duration of the switch. Hue dragging never opens it, so direct
 * manipulation stays instant.
 */
function withModeTransition() {
  const html = document.documentElement;
  html.setAttribute("data-mode-transition", "");
  const raw = getComputedStyle(html).getPropertyValue("--motion-mode-duration");
  const duration = Number.parseFloat(raw) || 200;
  window.clearTimeout(modeTransitionTimer);
  modeTransitionTimer = window.setTimeout(
    () => html.removeAttribute("data-mode-transition"),
    duration + 50,
  );
}

/** Initial state from the DOM (already set by the head script) or defaults. */
function readInitial<T>(read: () => T, fallback: T): T {
  if (typeof document === "undefined") return fallback;
  try {
    return read();
  } catch {
    return fallback;
  }
}

export default function ThemePanel({
  variant = "panel",
  headingLevel = "h2",
  label = "Theme",
}: Props) {
  // Several instances can coexist (hero, nav popover, /system docs) — ids
  // and radio-group names must be unique per instance or the native radio
  // grouping couples them across panels.
  const uid = useId();

  const [hue, setHue] = useState<number>(() =>
    readInitial(() => {
      // Same rule as the head script. An unset property reads as "", and
      // Number("") is 0 — a valid hue — so emptiness is checked, not v > 0.
      const raw = document.documentElement.style
        .getPropertyValue("--hue")
        .trim();
      const v = raw === "" ? NaN : Number(raw);
      return Number.isFinite(v) && v >= 0 && v <= 360 ? v : DEFAULT_HUE;
    }, DEFAULT_HUE),
  );
  const [scheme, setScheme] = useState<Scheme>(() =>
    readInitial(() => {
      const t = document.documentElement.dataset.theme;
      return t === "light" || t === "dark" ? t : "system";
    }, "system"),
  );
  const [density, setDensity] = useState<Density>(() =>
    readInitial(() => {
      const d = document.documentElement.dataset.density;
      return d === "tight" || d === "comfy" ? d : "normal";
    }, "normal"),
  );
  const [systemDark, setSystemDark] = useState(false);

  // Follow theming input from outside this instance (poster scrub, other
  // panel instances in nav popover / hero / docs). Dispatch happens in the
  // input handlers only, so there is no feedback loop — React bails out on
  // identical state. Contract & ordering rule: src/lib/theme-events.ts.
  useEffect(() => onHueChange((value) => setHue(Math.round(value))), []);
  useEffect(
    () =>
      onPrefChange(({ kind, value }) => {
        if (
          kind === "scheme" &&
          (value === "system" || value === "light" || value === "dark")
        ) {
          setScheme(value);
        }
        if (
          kind === "density" &&
          (value === "tight" || value === "normal" || value === "comfy")
        ) {
          setDensity(value);
        }
      }),
    [],
  );

  // Track the OS scheme for the badge while "system" is selected.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(media.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setSystemDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    // Applied on every tick — this is only a style recalc, not I/O.
    document.documentElement.style.setProperty("--hue", String(hue));

    // Persisting is debounced: localStorage.setItem is synchronous, and a
    // drag fires this effect on every pixel (~60/s). Writing on every tick
    // would block the main thread repeatedly for no visible benefit — only
    // the final value after the drag settles needs to survive a reload.
    const timeout = setTimeout(() => {
      try {
        // The default hue is stored as "no preference", like scheme and
        // density below — so a reset leaves no pref-* key behind.
        if (hue === DEFAULT_HUE) localStorage.removeItem("pref-hue");
        else localStorage.setItem("pref-hue", String(hue));
      } catch {
        /* storage unavailable */
      }
    }, 150);
    return () => clearTimeout(timeout);
  }, [hue]);

  // Skips the transition window while the mount effects apply initial state.
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) withModeTransition();
    const html = document.documentElement;
    try {
      if (scheme === "system") {
        delete html.dataset.theme;
        localStorage.removeItem("pref-theme");
      } else {
        html.dataset.theme = scheme;
        localStorage.setItem("pref-theme", scheme);
      }
    } catch {
      /* storage unavailable */
    }
  }, [scheme]);

  useEffect(() => {
    if (mounted.current) withModeTransition();
    const html = document.documentElement;
    try {
      if (density === "normal") {
        delete html.dataset.density;
        localStorage.removeItem("pref-density");
      } else {
        html.dataset.density = density;
        localStorage.setItem("pref-density", density);
      }
    } catch {
      /* storage unavailable */
    }
  }, [density]);

  useEffect(() => {
    mounted.current = true;
  }, []);

  const effectiveTheme: "light" | "dark" =
    scheme === "system" ? (systemDark ? "dark" : "light") : scheme;

  const worst = useMemo(
    () => worstPair(effectiveTheme, hue),
    [effectiveTheme, hue],
  );
  const passes = worst.margin >= 1;

  // "Default" is the state the site ships with — the same one a visitor
  // without stored preferences sees.
  const isDefault =
    hue === DEFAULT_HUE && scheme === "system" && density === "normal";

  /**
   * Back to the shipped defaults in one step. Three independent controls can
   * drift far from them (the hue is dragged, not typed), and only the panel
   * knows what "default" means — the state effects clear the pref-* keys on
   * their own once the values are back.
   */
  function resetTheming() {
    withModeTransition();
    setHue(DEFAULT_HUE);
    setScheme("system");
    setDensity("normal");
    // Other instances and the poster readouts follow the same contract the
    // input handlers use — dispatched once per changed dimension.
    dispatchHueChange(DEFAULT_HUE);
    dispatchPrefChange("scheme", "system");
    dispatchPrefChange("density", "normal");
  }

  const resetButton = (
    <button
      type="button"
      className="theme-panel__reset"
      onClick={resetTheming}
      disabled={isDefault}
      aria-label="Reset theme to defaults"
    >
      {variant === "strip" ? "reset theme" : "reset"}
    </button>
  );

  const schemeGroup = (
    <fieldset className="theme-panel__group">
      <legend className="theme-panel__label">Color scheme</legend>
      {(["system", "light", "dark"] as const).map((value) => (
        <label className="theme-panel__option" key={value}>
          <input
            type="radio"
            name={`theme-panel-scheme-${uid}`}
            value={value}
            checked={scheme === value}
            onChange={() => {
              setScheme(value);
              dispatchPrefChange("scheme", value);
            }}
          />
          {value}
        </label>
      ))}
    </fieldset>
  );

  const densityGroup = (
    <fieldset className="theme-panel__group">
      <legend className="theme-panel__label">Density</legend>
      {(["tight", "normal", "comfy"] as const).map((value) => (
        <label className="theme-panel__option" key={value}>
          <input
            type="radio"
            name={`theme-panel-density-${uid}`}
            value={value}
            checked={density === value}
            onChange={() => {
              setDensity(value);
              dispatchPrefChange("density", value);
            }}
          />
          {value}
        </label>
      ))}
    </fieldset>
  );

  // Strip: scheme + density only — hue lives on the poster canvas, the
  // contrast badge in the poster annotations.
  if (variant === "strip") {
    return (
      <div
        className="theme-panel theme-panel--strip"
        role="group"
        aria-label={label}
      >
        {schemeGroup}
        {densityGroup}
        {resetButton}
      </div>
    );
  }

  // The heading keeps its look in every position; only its outline level
  // follows the surrounding document.
  const Heading = headingLevel;

  return (
    <section
      className="theme-panel"
      {...(label === "Theme"
        ? { "aria-labelledby": `theme-panel-heading-${uid}` }
        : { "aria-label": label })}
    >
      <div className="theme-panel__head">
        <Heading
          className="theme-panel__heading"
          id={`theme-panel-heading-${uid}`}
        >
          Theme
        </Heading>
        {resetButton}
      </div>

      <div className="theme-panel__control">
        <label
          className="theme-panel__label"
          htmlFor={`theme-panel-hue-${uid}`}
        >
          Hue <code className="theme-panel__token">--hue: {hue}</code>
        </label>
        <input
          className="theme-panel__slider"
          id={`theme-panel-hue-${uid}`}
          type="range"
          min={0}
          max={360}
          step={1}
          value={hue}
          onChange={(event) => {
            const value = Number(event.target.value);
            setHue(value);
            dispatchHueChange(value);
          }}
        />
      </div>

      {schemeGroup}
      {densityGroup}

      <p className="theme-panel__contrast">
        <span
          className={`theme-panel__ratio${passes ? "" : " theme-panel__ratio--fail"}`}
        >
          {worst.ratio === Infinity ? "–" : `${worst.ratio.toFixed(2)}:1`}
        </span>{" "}
        most critical pair ({worst.fg} on {worst.bg}, needs {worst.min}:1),{" "}
        {passes ? "WCAG AA ✓" : "below AA"}
      </p>
    </section>
  );
}
