import { migrate } from 'drizzle-orm/neon-serverless/migrator';
import { db, pool } from './db';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function runMigrations() {
  try {
    console.log('Running database migrations...');
    
    // In production (dist/index.js), migrations are in dist/migrations
    // In development, migrations are in ./migrations
    const migrationsFolder = process.env.NODE_ENV === 'production' 
      ? join(__dirname, 'migrations')
      : './migrations';
    
    await migrate(db, { migrationsFolder });
    console.log('✓ Database migrations completed successfully');
  } catch (error: any) {
    // If tables already exist (code 42P07), that's fine - migrations already ran
    if (error?.code === '42P07') {
      console.log('✓ Database tables already exist, skipping migrations');
      return;
    }
    console.error('Failed to run migrations:', error);
    throw error;
  }
}

export async function closeDatabaseConnection() {
  await pool.end();
}
