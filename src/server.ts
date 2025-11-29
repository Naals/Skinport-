import Fastify from 'fastify';
import itemsRoutes from './routes/items.route';
import purchasesRoutes from './routes/purchases.route';
import { connectRedis, redisClient } from './libs/redis';
import { PORT } from './config';
import { sql } from './libs/db';

const server = Fastify({ logger: true });

async function start() {
    try {

        await connectRedis();
        server.log.info('Redis connected');


        await sql`SELECT 1`;
        server.log.info('Postgres connected');


        server.register(itemsRoutes, { prefix: '/api' });
        server.register(purchasesRoutes, { prefix: '/api' });

        await server.listen({ port: PORT, host: 'localhost' });
        server.log.info(`Server listening on ${PORT}`);
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
}

start();


process.on('SIGINT', async () => {
    server.log.info('SIGINT received, shutting down...');
    try {
        await redisClient.quit();
    } catch (_) {}
    process.exit(0);
});
