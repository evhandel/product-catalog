import { Modal, Form, Input, InputNumber, message } from 'antd';
import { useProductsStore } from './store';
import type { AddProductRequest } from './types';
import styles from './AddProductModal.module.css';

interface AddProductModalProps {
    open: boolean;
    onClose: () => void;
}

export function AddProductModal({ open, onClose }: AddProductModalProps) {
    const [form] = Form.useForm<AddProductRequest>();
    const addProduct = useProductsStore((s) => s.addProduct);

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                addProduct(values);
                void message.success('Товар успешно добавлен');
                form.resetFields();
                onClose();
            })
            .catch(() => {
                // validation failed — form shows errors inline
            });
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            title="Добавить товар"
            open={open}
            onOk={handleOk}
            onCancel={handleCancel}
            okText="Добавить"
            cancelText="Отмена"
            destroyOnClose
            className={styles['modal']}
        >
            <Form form={form} layout="vertical" requiredMark={false} className={styles['form']}>
                <Form.Item
                    label="Наименование"
                    name="title"
                    rules={[{ required: true, message: 'Введите наименование' }]}
                >
                    <Input placeholder="Введите наименование" />
                </Form.Item>

                <Form.Item
                    label="Цена"
                    name="price"
                    rules={[{ required: true, message: 'Введите цену' }]}
                >
                    <InputNumber placeholder="Введите цену" min={0} style={{ width: '100%' }} />
                </Form.Item>

                <Form.Item label="Вендор" name="brand">
                    <Input placeholder="Введите вендор" />
                </Form.Item>

                <Form.Item label="Артикул" name="sku">
                    <Input placeholder="Введите артикул" />
                </Form.Item>
            </Form>
        </Modal>
    );
}
