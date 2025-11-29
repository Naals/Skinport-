import { sql } from '../libs/db';

export async function getUserById(userId: number) {
    const [user] = await sql<[ { id: number; name: string; balance: string } ]>`SELECT id, name, balance FROM users WHERE id = ${userId}`;
    return user ?? null;
}

export async function getProductById(productId: number) {
    const [p] = await sql`SELECT id, name, price, description FROM products WHERE id = ${productId}`;
    return p ?? null;
}

export async function createPurchase(userId: number, productId: number, price: string) {

    const [purchase] = await sql`
    INSERT INTO purchases (user_id, product_id, price_at_purchase)
    VALUES (${userId}, ${productId}, ${price})
    RETURNING id, user_id, product_id, price_at_purchase, created_at
  `;
    return purchase;
}

export async function updateUserBalance(userId: number, newBalance: string) {
    const [u] = await sql`
    UPDATE users SET balance = ${newBalance} WHERE id = ${userId} RETURNING id, balance
  `;
    return u ?? null;
}
