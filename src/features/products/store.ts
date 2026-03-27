import { create } from 'zustand';
import { getProducts, searchProducts } from './api';
import type { AddProductRequest, GetProductsParams, Product } from './types';
import { getErrorMessage } from '@/shared/lib/getErrorMessage';

interface ProductsState {
    products: Product[];
    total: number;
    loading: boolean;
    error: string | null;
    searchQuery: string;
    skip: number;
    limit: number;
    sortBy: string | null;
    sortOrder: 'asc' | 'desc' | null;
}

interface ProductsActions {
    fetchProducts: () => Promise<void>;
    setSearch: (query: string) => void;
    addProduct: (data: AddProductRequest) => void;
    refreshProducts: () => void;
    setPage: (skip: number) => void;
    setSort: (sortBy: string | null, sortOrder: 'asc' | 'desc' | null) => void;
}

export const useProductsStore = create<ProductsState & ProductsActions>()((set, get) => ({
    products: [],
    total: 0,
    loading: false,
    error: null,
    searchQuery: '',
    skip: 0,
    limit: 10,
    sortBy: null,
    sortOrder: null,

    fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
            const { skip, limit, searchQuery, sortBy, sortOrder } = get();
            const params: GetProductsParams = { skip, limit };
            if (sortBy && sortOrder) {
                params.sortBy = sortBy;
                params.order = sortOrder;
            }
            const response = searchQuery
                ? await searchProducts(searchQuery, params)
                : await getProducts(params);
            set({ products: response.products, total: response.total, loading: false });
        } catch (error: unknown) {
            const errorMessage = getErrorMessage(error, 'Ошибка загрузки товаров');
            set({ error: errorMessage, loading: false });
        }
    },

    setSearch: (query) => {
        set({ searchQuery: query, skip: 0 });
        void get().fetchProducts();
    },

    addProduct: (data) => {
        const product: Product = {
            id: Date.now(),
            title: data.title,
            price: data.price,
            brand: data.brand ?? '',
            sku: data.sku ?? '',
            description: '',
            category: '',
            discountPercentage: 0,
            rating: 0,
            stock: 0,
            tags: [],
            weight: 0,
            dimensions: { width: 0, height: 0, depth: 0 },
            warrantyInformation: '',
            shippingInformation: '',
            availabilityStatus: '',
            reviews: [],
            returnPolicy: '',
            minimumOrderQuantity: 1,
            meta: {
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                barcode: '',
                qrCode: '',
            },
            images: [],
            thumbnail: '',
        };
        set((state) => ({
            products: [product, ...state.products],
            total: state.total + 1,
        }));
    },

    refreshProducts: () => {
        set({ skip: 0 });
        void get().fetchProducts();
    },

    setPage: (skip) => {
        set({ skip });
        void get().fetchProducts();
    },

    setSort: (sortBy, sortOrder) => {
        set({ sortBy, sortOrder, skip: 0 });
        void get().fetchProducts();
    },
}));
