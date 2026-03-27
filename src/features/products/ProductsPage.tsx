import { useEffect, useState } from 'react';
import { Button, Typography, Flex, Alert } from 'antd';
import Icon from '@ant-design/icons';
import { useProductsStore } from './store';
import { ArrowsClockwiseIcon } from './icons/ArrowsClockwiseIcon';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { SearchBar } from './SearchBar';
import { ProductsTable } from './ProductsTable';
import { AddProductModal } from './AddProductModal';
import styles from './ProductsPage.module.css';

const { Title } = Typography;

export function ProductsPage() {
    const loading = useProductsStore((s) => s.loading);
    const fetchProducts = useProductsStore((s) => s.fetchProducts);
    const setSearch = useProductsStore((s) => s.setSearch);
    const refreshProducts = useProductsStore((s) => s.refreshProducts);
    const error = useProductsStore((s) => s.error);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        void fetchProducts();
    }, [fetchProducts]);

    const handleAdd = () => {
        setIsModalOpen(true);
    };

    return (
        <div className={styles['page']}>
            <div className={styles['navbar']}>
                <Title level={3} className={styles['title']}>
                    Товары
                </Title>
                <div className={styles['searchWrapper']}>
                    <SearchBar onSearch={setSearch} loading={loading} />
                </div>
            </div>

            <div className={styles['card']}>
                <Flex align="center" justify="space-between" className={styles['toolbar']}>
                    <span className={styles['toolbarTitle']}>Все позиции</span>
                    <Flex gap={8}>
                        <Button
                            icon={<Icon component={ArrowsClockwiseIcon} style={{ fontSize: 22 }} />}
                            onClick={refreshProducts}
                            className={styles['refreshButton']}
                        />
                        <Button
                            type="primary"
                            icon={<Icon component={PlusCircleIcon} style={{ fontSize: 22 }} />}
                            onClick={handleAdd}
                            className={styles['addButton']}
                        >
                            Добавить
                        </Button>
                    </Flex>
                </Flex>

                {error && (
                    <Alert
                        type="error"
                        message={error}
                        showIcon
                        closable
                        action={
                            <Button size="small" danger onClick={refreshProducts}>
                                Повторить
                            </Button>
                        }
                        className={styles['alert']}
                    />
                )}

                <ProductsTable />
            </div>

            <AddProductModal
                open={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                }}
            />
        </div>
    );
}
