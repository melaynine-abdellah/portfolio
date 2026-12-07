import type { CSSProperties, ReactNode, Ref } from "react";

/** Renders a 1920×1080 artboard exactly as designed, scaled to the viewport width. */
export default function Stage({
  children,
  id,
  className = "",
  style,
  innerStyle,
  ref,
  label,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  innerStyle?: CSSProperties;
  ref?: Ref<HTMLElement>;
  label?: string;
}) {
  return (
    <section id={id} ref={ref} className={`stage ${className}`} style={style} aria-label={label}>
      <div className="stage-inner" style={innerStyle}>
        {children}
      </div>
    </section>
  );
}
