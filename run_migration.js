import { migrate } from './packages/evershop/src/bin/lib/bootstrap/migrate.js';
import { getCoreModules } from './packages/evershop/src/bin/lib/loadModules.js';

async function runMigration() {
  try {
    const coreModules = getCoreModules();
    await migrate(coreModules);
    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigration();