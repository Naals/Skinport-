import { FastifyInstance } from 'fastify';
import { purchaseProduct } from '../services/purchase.service';
import { getUserById } from '../repos/db.repo';

export default async function purchasesRoutes(fastify: FastifyInstance) {
    fastify.post('/purchase', async (request, reply) => {

        try {
            const { userId, productId } = request.body as { userId: number; productId: number };
            if (!userId || !productId) {
                return reply.status(400).send({ error: 'userId and productId required' });
            }

            const result = await purchaseProduct(userId, productId);

            const user = await getUserById(userId);

            return reply.status(200).send({
                message: 'Purchase successful',
                purchaseId: result.purchaseId,
                balance: user?.balance
            });
        } catch (err: any) {
            if (String(err.message).includes('Insufficient funds')) {
                return reply.status(400).send({ error: err.message });
            }
            reply.log.error(err);
            return reply.status(500).send({ error: err.message ?? 'Purchase failed' });
        }
    });
}
