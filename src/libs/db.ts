import postgres from 'postgres';
import { DATABASE_URL } from '../config';

export const sql = postgres(DATABASE_URL, {
   
});

