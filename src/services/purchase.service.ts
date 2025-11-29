import { sql } from '../libs/db';

export async function purchaseProduct(userId: number, productId: number) {
    return await sql.begin(async (tx) => {

        const [user] = await tx`SELECT id, balance FROM users WHERE id = ${userId} FOR UPDATE`;
        if (!user) {
            throw new Error('User not found');
        }
        const userBalance = Number(user.balance);


        const [product] = await tx`SELECT id, price FROM products WHERE id = ${productId}`;
        if (!product) {
            throw new Error('Product not found');
        }
        const price = Number(product.price);

        if (Number.isNaN(price) || Number.isNaN(userBalance)) {
            throw new Error('Invalid price or balance');
        }

        if (userBalance < price) {
            throw new Error('Insufficient funds');
        }

        const newBalance = (userBalance - price).toFixed(4);


        const [updated] = await tx`UPDATE users SET balance = ${newBalance} WHERE id = ${userId} RETURNING id, balance`;


        const [purchase] = await tx`
      INSERT INTO purchases (user_id, product_id, price_at_purchase)
      VALUES (${userId}, ${productId}, ${price})
      RETURNING id, created_at
    `;

        return {
            updatedBalance: updated.balance,
            purchaseId: purchase.id
        };
    });
}
