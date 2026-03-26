import { colors } from '../colors';
import { spacing, spacingScale } from '../spacing';
import { typography } from '../typography';

describe('design tokens', () => {
  it('exports the approved color palette', () => {
    expect(colors.brandOrange).toBe('#E65100');
    expect(colors.brandRed).toBe('#E53935');
    expect(colors.surfaceVariant).toBe('#FFF3E0');
    expect(colors.notifBanner).toBe('#E65100');
  });

  it('exports the approved 4dp spacing scale', () => {
    expect(spacingScale).toEqual([4, 8, 12, 16, 20, 24, 32, 48, 64]);
    expect(spacing.hero).toBe(64);
  });

  it('keeps Vietnamese-safe line heights in typography tokens', () => {
    expect(typography.noteTitle.lineHeight).toBe(24);
    expect(typography.noteBody.lineHeight).toBe(20);
    expect(typography.helperText.lineHeight).toBe(18);
  });
});
