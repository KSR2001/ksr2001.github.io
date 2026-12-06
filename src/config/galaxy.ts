import settings from './galaxy.json' with { type: 'json' };

function integer(config: Record<string, unknown>, key: string, min: number, max: number) {
  const value = config[key];
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max) {
    throw new Error(`galaxy.json: ${key} must be an integer from ${min} to ${max}.`);
  }
  return value;
}

function opacity(config: Record<string, unknown>, key: string) {
  const value = config[key];
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`galaxy.json: ${key} must be a number from 0 to 1.`);
  }
  return value;
}

function validateGalaxy(config: Record<string, unknown>) {
  const maxStars = integer(config, 'maxStars', 0, 10000);
  const shootingStarDelayMin = integer(config, 'shootingStarDelayMin', 1, Number.MAX_SAFE_INTEGER);
  return {
    starsPerMegapixel: integer(config, 'starsPerMegapixel', 0, Number.MAX_SAFE_INTEGER),
    maxStars,
    mobileMaxStars: integer(config, 'mobileMaxStars', 0, maxStars),
    shootingStarDelayMin,
    shootingStarDelayMax: integer(config, 'shootingStarDelayMax', shootingStarDelayMin, Number.MAX_SAFE_INTEGER),
    lightOpacity: opacity(config, 'lightOpacity'),
    darkOpacity: opacity(config, 'darkOpacity'),
  };
}

export const galaxyConfig = validateGalaxy(settings);
