import type { AddProductRequest, GetProductsParams, Product, ProductsResponse } from './types';
import api from '@/shared/api/axios';

export async function getProducts(params?: GetProductsParams): Promise<ProductsResponse> {
    const response = await api.get<ProductsResponse>('/products', { params });
    return response.data;
}

export async function searchProducts(
    query: string,
    params?: GetProductsParams,
): Promise<ProductsResponse> {
    const response = await api.get<ProductsResponse>('/products/search', {
        params: { q: query, ...params },
    });
    return response.data;
}

export async function addProduct(data: AddProductRequest): Promise<Product> {
    const response = await api.post<Product>('/products/add', data);
    return response.data;
}
