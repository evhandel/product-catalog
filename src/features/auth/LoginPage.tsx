import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Form,
    Input,
    Button,
    Checkbox,
    Typography,
    Divider,
    Alert,
    Flex,
    ConfigProvider,
} from 'antd';
import { AppLogo } from '@/shared/ui/AppLogo';
import Icon from '@ant-design/icons';
import { UserIcon } from './icons/UserIcon';
import { LockIcon } from './icons/LockIcon';
import { ClearIcon } from './icons/ClearIcon';
import styles from './LoginPage.module.css';
import { colorBorderLight } from '@/shared/theme/colors';
import { radiusLgValue } from '@/shared/theme/radius';
import { useAuthStore } from './store';
import type { AuthRequest } from './types';
import type { ThemeConfig } from 'antd';

const { Title, Text, Link } = Typography;

const loginFormTheme: ThemeConfig = {
    token: {
        borderRadius: radiusLgValue,
    },
    components: {
        Input: {
            controlHeight: 55,
            colorBorder: colorBorderLight,
            lineWidth: 1.5,
            fontSize: 18,
        },
        Form: {
            labelFontSize: 18,
        },
    },
};

export function LoginPage() {
    const navigate = useNavigate();

    const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
    const loading = useAuthStore((s) => s.loading);
    const error = useAuthStore((s) => s.error);
    const rememberMe = useAuthStore((s) => s.rememberMe);
    const login = useAuthStore((s) => s.login);
    const setRememberMe = useAuthStore((s) => s.setRememberMe);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/products', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleFinish = (values: AuthRequest) => {
        void login(values);
    };

    return (
        <Flex align="center" justify="center" className={styles['page']}>
            <div className={styles['cardOuter']}>
                <div className={styles['cardInner']}>
                    <Flex vertical align="center" className={styles['logoSection']}>
                        <AppLogo style={{ marginBottom: 2 }} />
                        <Title level={1} className={styles['title']}>
                            Добро пожаловать!
                        </Title>
                        <Text className={styles['subtitle']}>Пожалуйста, авторизируйтесь</Text>
                    </Flex>

                    <ConfigProvider theme={loginFormTheme}>
                        <Form<AuthRequest>
                            layout="vertical"
                            onFinish={handleFinish}
                            onValuesChange={() => {
                                useAuthStore.setState({ error: null });
                            }}
                            requiredMark={false}
                            className={styles['loginForm']}
                        >
                            <Form.Item
                                label="Логин"
                                name="username"
                                rules={[{ required: true, message: 'Введите логин' }]}
                            >
                                <Input
                                    prefix={<Icon component={UserIcon} style={{ fontSize: 20 }} />}
                                    allowClear={{
                                        clearIcon: (
                                            <Icon component={ClearIcon} style={{ fontSize: 20 }} />
                                        ),
                                    }}
                                />
                            </Form.Item>

                            <Form.Item
                                label="Пароль"
                                name="password"
                                rules={[{ required: true, message: 'Введите пароль' }]}
                            >
                                <Input.Password
                                    prefix={<Icon component={LockIcon} style={{ fontSize: 20 }} />}
                                />
                            </Form.Item>

                            <Checkbox
                                checked={rememberMe}
                                onChange={(e) => {
                                    setRememberMe(e.target.checked);
                                }}
                                className={styles['checkbox']}
                            >
                                Запомнить данные
                            </Checkbox>

                            {error && (
                                <Alert
                                    type="error"
                                    message={error}
                                    showIcon
                                    className={styles['alert']}
                                />
                            )}

                            <Form.Item style={{ marginBottom: 0 }}>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    block
                                    size="large"
                                    className={styles['submitButton']}
                                >
                                    Войти
                                </Button>
                            </Form.Item>
                        </Form>
                    </ConfigProvider>

                    <Divider plain className={styles['divider']}>
                        или
                    </Divider>

                    <Flex justify="center">
                        <Text className={styles['signupText']}>
                            Нет аккаунта?{' '}
                            <Link underline className={styles['signupLink']}>
                                Создать
                            </Link>
                        </Text>
                    </Flex>
                </div>
            </div>
        </Flex>
    );
}
