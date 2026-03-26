export const colors = {
  brandOrange: '#E65100',
  brandRed: '#E53935',
  brandRedDark: '#B71C1C',
  surface: '#FFFFFF',
  surfaceVariant: '#FFF3E0',
  surfaceDim: '#F5F5F5',
  textPrimary: '#212121',
  textSecondary: '#757575',
  textDisabled: '#BDBDBD',
  success: '#43A047',
  error: '#E53935',
  warning: '#FB8C00',
  notifBanner: '#E65100',
} as const;

export type AppColors = typeof colors;
