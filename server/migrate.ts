import { migrate } from 'drizzle-orm/neon-serverless/migrator';
import { db, pool } from './db';

export async function runMigrations() {
  try {
    console.log('Running database migrations...');
    await migrate(db, { migrationsFolder: './migrations' });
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
