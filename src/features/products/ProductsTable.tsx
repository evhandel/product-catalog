import { Table, Empty, Flex, Tooltip, message } from 'antd';
import type { TableColumnsType, PaginationProps, TablePaginationConfig } from 'antd';
import Icon, { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useMemo } from 'react';
import { useProductsStore } from './store';
import { PlusIcon } from './icons/PlusIcon';
import { DotsIcon } from './icons/DotsIcon';
import type { SorterResult, FilterValue } from 'antd/es/table/interface';
import type { Product } from './types';
import styles from './ProductsTable.module.css';

const paginationItemRender: PaginationProps['itemRender'] = (_page, type, originalElement) => {
    if (type === 'prev') {
        return <LeftOutlined />;
    }
    if (type === 'next') {
        return <RightOutlined />;
    }
    return originalElement;
};

export function ProductsTable() {
    const products = useProductsStore((s) => s.products);
    const total = useProductsStore((s) => s.total);
    const loading = useProductsStore((s) => s.loading);
    const skip = useProductsStore((s) => s.skip);
    const limit = useProductsStore((s) => s.limit);
    const setPage = useProductsStore((s) => s.setPage);
    const setSort = useProductsStore((s) => s.setSort);
    const sortBy = useProductsStore((s) => s.sortBy);
    const sortOrder = useProductsStore((s) => s.sortOrder);
    const searchQuery = useProductsStore((s) => s.searchQuery);

    const emptyText = searchQuery ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Товары не найдены" />
    ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Нет товаров" />
    );

    const columns: TableColumnsType<Product> = useMemo(
        () => [
            {
                title: 'Наименование',
                dataIndex: 'title',
                key: 'title',
                ellipsis: true,
                render: (title: string, record) => (
                    <Tooltip title={title}>
                        <div className={styles['titleCell']}>
                            <img
                                src={record.thumbnail}
                                alt={title}
                                className={styles['thumbnail']}
                            />
                            <div className={styles['titleInfo']}>
                                <span className={styles['productName']}>{title}</span>
                                <span className={styles['category']}>{record.category}</span>
                            </div>
                        </div>
                    </Tooltip>
                ),
            },
            {
                title: 'Вендор',
                dataIndex: 'brand',
                key: 'brand',
                align: 'center',
                ellipsis: true,
                render: (brand: string) => <span className={styles['vendorCell']}>{brand}</span>,
            },
            {
                title: 'Артикул',
                dataIndex: 'sku',
                key: 'sku',
                align: 'center',
                ellipsis: true,
                render: (sku: string) => <span className={styles['skuCell']}>{sku}</span>,
            },
            {
                title: 'Оценка',
                dataIndex: 'rating',
                key: 'rating',
                align: 'center',
                ellipsis: true,
                sorter: true,
                sortOrder:
                    sortBy === 'rating' ? (sortOrder === 'asc' ? 'ascend' : 'descend') : null,
                render: (rating: number) => (
                    <span className={styles['ratingCell']}>
                        {rating < 3.5 ? (
                            <span className={styles['ratingLow']}>
                                {parseFloat(rating.toFixed(1))}
                            </span>
                        ) : (
                            parseFloat(rating.toFixed(1))
                        )}
                        /5
                    </span>
                ),
            },
            {
                title: 'Цена, ₽',
                dataIndex: 'price',
                key: 'price',
                align: 'center',
                ellipsis: true,
                sorter: true,
                sortOrder: sortBy === 'price' ? (sortOrder === 'asc' ? 'ascend' : 'descend') : null,
                render: (price: number) => {
                    const formatted = price.toLocaleString('ru-RU', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    });
                    const sepIndex = formatted.lastIndexOf(',');
                    return (
                        <span className={styles['priceCell']}>
                            {formatted.slice(0, sepIndex)}
                            <span className={styles['priceFraction']}>
                                {formatted.slice(sepIndex)}
                            </span>
                        </span>
                    );
                },
            },
            {
                title: '',
                key: 'actions',
                width: 120,
                render: () => (
                    <Flex gap={32} align="center" justify="center">
                        <button
                            className={styles['addPill']}
                            type="button"
                            aria-label="Добавить"
                            onClick={() => {
                                void message.info('Функция в разработке');
                            }}
                        >
                            <Icon component={PlusIcon} />
                        </button>
                        <button
                            className={styles['dotsBtn']}
                            type="button"
                            aria-label="Ещё"
                            onClick={() => {
                                void message.info('Функция в разработке');
                            }}
                        >
                            <Icon component={DotsIcon} />
                        </button>
                    </Flex>
                ),
            },
        ],
        [sortBy, sortOrder],
    );

    const handleTableChange = (
        pagination: TablePaginationConfig,
        _filters: Record<string, FilterValue | null>,
        sorter: SorterResult<Product> | SorterResult<Product>[],
    ) => {
        const singleSorter = Array.isArray(sorter) ? sorter[0] : sorter;
        const newSortBy = singleSorter?.order ? (singleSorter.field as string) : null;
        const newSortOrder =
            singleSorter?.order === 'ascend'
                ? 'asc'
                : singleSorter?.order === 'descend'
                  ? 'desc'
                  : null;

        const sortChanged = newSortBy !== sortBy || newSortOrder !== sortOrder;

        if (sortChanged) {
            setSort(newSortBy, newSortOrder);
            return;
        }

        const newSkip = ((pagination.current ?? 1) - 1) * (pagination.pageSize ?? limit);
        if (newSkip !== skip) {
            setPage(newSkip);
        }
    };

    return (
        <Table<Product>
            className={styles['tableWrapper']}
            rowKey="id"
            columns={columns}
            dataSource={products}
            loading={loading}
            locale={{ emptyText }}
            rowSelection={{ columnWidth: 58, onChange: () => {} }}
            onChange={handleTableChange}
            pagination={{
                current: Math.floor(skip / limit) + 1,
                pageSize: limit,
                total,
                showSizeChanger: false,
                showTotal: (total, range) => (
                    <>
                        <span className={styles['totalLabel']}>Показано </span>
                        {range[0]}–{range[1]}
                        <span className={styles['totalLabel']}> из </span>
                        {total}
                    </>
                ),
                itemRender: paginationItemRender,
            }}
        />
    );
}
