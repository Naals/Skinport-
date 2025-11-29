import {
    SKINPORT_BASE_URL,
    SKINPORT_APP_ID,
    SKINPORT_CURRENCY,
    ITEMS_CACHE_TTL_SECONDS
} from '../config';
import { redisClient } from '../libs/redis';
import type { ItemWithMinPrices, SkinportItemRaw } from '../types';

const ITEMS_ENDPOINT = `${SKINPORT_BASE_URL}/v1/items`;

async function fetchFromSkinport(): Promise<SkinportItemRaw[]> {

    const url = new URL(ITEMS_ENDPOINT);
    url.searchParams.set('app_id', SKINPORT_APP_ID);
    url.searchParams.set('currency', SKINPORT_CURRENCY);

    const res = await fetch(url.toString());
    console.log(res);
    if (!res.ok) {
        throw new Error(`Skinport API error: ${res.status} ${res.statusText}`);
    }
    const data = await res.json();
    return data.items ?? data;
}

function computeMinPrices(item: SkinportItemRaw): ItemWithMinPrices {
    const listings = item.listings ?? [];
    let minTradable: number | null = null;
    let minNonTradable: number | null = null;

    for (const l of listings) {
        const p = Number(l.price);
        if (Number.isNaN(p)) continue;
        if (l.tradable) {
            if (minTradable === null || p < minTradable) minTradable = p;
        } else {
            if (minNonTradable === null || p < minNonTradable) minNonTradable = p;
        }
    }

    return {
        id: item.id,
        name: item.name,
        min_price_tradable: minTradable,
        min_price_non_tradable: minNonTradable
    };
}

export async function getItemsWithMinPrices(query = ''): Promise<ItemWithMinPrices[]> {
    const cacheKey = `items:query:${query || 'all'}`;
    try {
        const cached = await redisClient.get(cacheKey);
        if (cached) {
            return JSON.parse(cached) as ItemWithMinPrices[];
        }
    } catch (err) {
        console.warn('Redis read failed:', err);
    }

    const rawItems = await fetchFromSkinport();
    const items = rawItems.map(computeMinPrices);

    try {
        await redisClient.setEx(cacheKey, ITEMS_CACHE_TTL_SECONDS, JSON.stringify(items));
    } catch (err) {
        console.warn('Redis write failed:', err);
    }

    return items;
}
