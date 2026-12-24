import type { CSSProperties, ReactNode } from "react";
import { LogoMark } from "./Logo";

/**
 * The upright display that carries photography across the site: a dark frame
 * with a real edge, a small brand bar and an optional caption panel.
 * Styles: .device* in globals.css.
 */
export function Device({
  children,
  panel,
  counter,
  className = "",
  style,
}: {
  children: ReactNode;
  panel?: ReactNode;
  counter?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`device ${className}`} style={style}>
      <div className="device-screen">
        <div className="device-media">{children}</div>
        <div className="device-bar" aria-hidden="true">
          <LogoMark className="h-3.5 w-3.5 shrink-0" />
          <span className="text-[0.6875rem] font-bold tracking-[0.08em]">HARBOURSTONE</span>
          {counter ? <span className="device-count ml-auto whitespace-nowrap tabular-nums opacity-80">{counter}</span> : null}
        </div>
        {panel ? <div className="device-panel">{panel}</div> : null}
      </div>
    </div>
  );
}

/** A laptop carrying the same screen, for the home stage. */
export function Laptop({ children, panel, counter }: { children: ReactNode; panel: ReactNode; counter: ReactNode }) {
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <div className="laptop-screen">
          <div className="device-media">{children}</div>
          <div className="device-bar" aria-hidden="true">
            <LogoMark className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[0.6875rem] font-bold tracking-[0.08em]">HARBOURSTONE</span>
            <span className="ml-auto whitespace-nowrap text-[0.75rem] tabular-nums opacity-80">{counter}</span>
          </div>
          <div className="laptop-panel">{panel}</div>
        </div>
      </div>
      <div className="laptop-base" aria-hidden="true" />
    </div>
  );
}

/** The Harbourstone mark at full height behind the laptop. Scrolling scales it up until it fills the stage. */
export function StageMark() {
  return <LogoMark className="stage-mark" />;
}

/** The same mark behind the phone on inner pages. */
export function IntroMark() {
  return <LogoMark className="intro-mark" />;
}
