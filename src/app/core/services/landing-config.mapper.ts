import { LandingConfig } from '../models/landing-config.model';

/**
 * Convierte la respuesta cruda del origen de datos en `LandingConfig`.
 * El mock ya tiene la forma del contrato; si el backend responde con otra forma, la traducción va aquí.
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
