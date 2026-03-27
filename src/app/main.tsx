import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import App from './App';
import { theme } from '@/shared/theme/theme';
import { injectCssColorVariables } from '@/shared/theme/colors';
import { injectCssSpacingVariables } from '@/shared/theme/spacing';
import { injectCssRadiusVariables } from '@/shared/theme/radius';
import { injectCssShadowVariables } from '@/shared/theme/shadows';
import './index.css';

injectCssColorVariables();
injectCssSpacingVariables();
injectCssRadiusVariables();
injectCssShadowVariables();

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ConfigProvider theme={theme}>
            <App />
        </ConfigProvider>
    </React.StrictMode>,
);
