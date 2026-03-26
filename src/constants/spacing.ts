export const spacingScale = [4, 8, 12, 16, 20, 24, 32, 48, 64] as const;

export const spacing = {
  xs: spacingScale[0],
  sm: spacingScale[1],
  md: spacingScale[2],
  lg: spacingScale[3],
  xl: spacingScale[4],
  xxl: spacingScale[5],
  xxxl: spacingScale[6],
  display: spacingScale[7],
  hero: spacingScale[8],
} as const;

export type AppSpacing = typeof spacing;
