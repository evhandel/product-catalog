import type { ThemeConfig } from 'antd';
import { radiusMdValue, radiusXsValue } from './radius';
import {
    colorPrimary,
    colorBgSurface,
    colorTextSecondary,
    colorBorderRow,
    colorCheckbox,
    colorPrimaryLight,
    colorTextOnAccent,
} from './colors';

export const theme: ThemeConfig = {
    token: {
        colorPrimary: colorPrimary,
        borderRadius: radiusMdValue,
        controlInteractiveSize: 22,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    components: {
        Table: {
            headerBg: colorBgSurface,
            headerColor: colorTextSecondary,
            headerSplitColor: 'transparent',
            cellPaddingBlock: 0,
            cellPaddingInline: 18,
            cellFontSize: 16,
            borderColor: colorBorderRow,
        },
        Checkbox: {
            colorPrimary: colorCheckbox,
            colorPrimaryHover: colorCheckbox,
            controlInteractiveSize: 22,
            borderRadiusSM: radiusXsValue,
        },
        Pagination: {
            itemSize: 30,
            itemActiveBg: colorPrimaryLight,
            itemActiveColor: colorTextOnAccent,
            itemActiveColorHover: colorTextOnAccent,
            itemBg: colorBgSurface,
        },
    },
};
