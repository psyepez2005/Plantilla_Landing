import { LandingConfig } from '../models/landing-config.model';

/**
 * Convierte los datos recibidos al formato que usa la landing.
 * El archivo de prueba ya viene en ese formato. Si el backend envía otro formato, se adapta aquí.
 */
export function mapLandingConfig(raw: unknown): LandingConfig {
  if (!isRecord(raw) || !isRecord(raw['theme']) || !isRecord(raw['sections'])) {
    throw new Error('La configuración de la landing no tiene la forma esperada.');
  }
  return raw as unknown as LandingConfig;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
