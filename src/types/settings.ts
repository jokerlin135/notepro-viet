export const SETTINGS_SCHEMA_VERSION = 1;

export interface AppSettings {
  prepReminderDefaultDays: number | null;
  schemaVersion: number;
}

export const DEFAULT_SETTINGS: AppSettings = {
  prepReminderDefaultDays: 3,
  schemaVersion: SETTINGS_SCHEMA_VERSION,
};
