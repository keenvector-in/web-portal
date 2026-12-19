import type { CSSProperties, ElementType, ReactNode } from "react";

// ponytail: a tiny stand-in for MUI's Box/Typography `sx`, used only by the drawn product screens
// in mocks.tsx. Those render at a fixed 1200x760 and are scaled like a picture, so every value is
// static: no breakpoints and no pseudo-selectors. Pages are Tailwind; use this nowhere else.
type Sx = Record<string, string | number | undefined>;

const SPACE: Record<string, string[]> = {
  p: ["padding"], px: ["paddingLeft", "paddingRight"], py: ["paddingTop", "paddingBottom"],
  pt: ["paddingTop"], pb: ["paddingBottom"], pl: ["paddingLeft"], pr: ["paddingRight"],
  m: ["margin"], mx: ["marginLeft", "marginRight"], my: ["marginTop", "marginBottom"],
  mt: ["marginTop"], mb: ["marginBottom"], ml: ["marginLeft"], mr: ["marginRight"],
  gap: ["gap"], rowGap: ["rowGap"], columnGap: ["columnGap"],
};
const SIZE = new Set(["width", "height", "minWidth", "maxWidth", "minHeight", "maxHeight"]);

export function sxToStyle(sx: Sx = {}): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(sx)) {
    if (v === undefined) continue;
    if (SPACE[k]) for (const p of SPACE[k]) out[p] = typeof v === "number" ? v * 8 : v;
    else if (k === "bgcolor") out.backgroundColor = v;
    else if (k === "borderRadius") out.borderRadius = typeof v === "number" ? v * 14 : v; // MUI shape.borderRadius = 14
    else if (SIZE.has(k) && typeof v === "number" && v > 0 && v <= 1) out[k] = `${v * 100}%`;
    else if (k === "border" && typeof v === "number") out.border = `${v}px solid`;
    else out[k] = v;
  }
  return out as CSSProperties;
}

type Props = { component?: ElementType; sx?: Sx; children?: ReactNode; [attr: string]: unknown };

export function Box({ component: C = "div", sx, ...rest }: Props) {
  return <C style={sxToStyle(sx)} {...rest} />;
}

export function Typography({ component: C = "p", sx, ...rest }: Props) {
  return <C style={{ margin: 0, fontSize: 16, lineHeight: 1.5, ...sxToStyle(sx) }} {...rest} />;
}
