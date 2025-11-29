import { FastifyInstance } from 'fastify';
import { getItemsWithMinPrices } from '../services/skinport.service';

export default async function itemsRoutes(fastify: FastifyInstance) {
    fastify.get('/items', async (request, reply) => {
        try {
            const q = (request.query as any).q ?? '';
            const items = await getItemsWithMinPrices(q);
            return reply.status(200).send({ items });
        } catch (err) {
            fastify.log.error(err);
            return reply.status(500).send({ error: 'Failed to fetch items' });
        }
    });
}
