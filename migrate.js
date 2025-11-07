import { migrate } from './packages/evershop/src/bin/lib/bootstrap/migrate.js';
import { getCoreModules } from './packages/evershop/src/bin/lib/loadModules.js';

(async () => {
  try {
    const coreModules = getCoreModules();
    await migrate(coreModules);
    console.log('Migration completed successfully');
    process.exit(0);
  } catch (e) {
    console.error('Migration failed:', e);
    process.exit(1);
  }
})();
