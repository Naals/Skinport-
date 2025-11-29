import dotenv from 'dotenv';
dotenv.config();

export const PORT = Number(3000);
export const DATABASE_URL = 'postgres://aslantynyshtyk:asik2004934n@localhost:5432/skinport';
export const REDIS_URL = 'redis://localhost:6379';
export const SKINPORT_BASE_URL = 'https://api.skinport.com';
export const SKINPORT_APP_ID = '730';
export const SKINPORT_CURRENCY = 'EUR';
export const ITEMS_CACHE_TTL_SECONDS = Number(60);
