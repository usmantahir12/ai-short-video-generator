import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

// Initialize Neon client with the database URL
const sql = neon(process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL);

// Export the Drizzle ORM instance
export const db = drizzle(sql);
