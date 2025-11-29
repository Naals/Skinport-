export type Listing = {
    price: number;
    tradable: boolean;
};

export type SkinportItemRaw = {
    id: string;
    name: string;
    listings: Listing[];
};

export type ItemWithMinPrices = {
    id: string;
    name: string;
    min_price_tradable: number | null;
    min_price_non_tradable: number | null;
};
