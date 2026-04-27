import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';

// Attempt to initialize Angular testing env; ignore if already initialized
try {
  setupZoneTestEnv();
} catch {
  // Swallow double-initialization error
}
