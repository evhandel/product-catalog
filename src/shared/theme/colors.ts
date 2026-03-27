/**
 * Единый источник правды для всех цветов проекта.
 * Используется в theme.ts (Ant Design) и инжектируется как CSS-переменные.
 */

export const colorPrimary = '#242ddb';
export const colorPrimaryLight = '#797fea';
export const colorCheckbox = '#3C538E';
export const colorPrimaryBorder = '#367AFF';

export const colorText = '#000000';
export const colorTextHeading = '#161919';
export const colorTextPrice = '#222222';
export const colorTextDark = '#333333';
export const colorTextSecondary = '#b2b3b9';
export const colorTextMuted = '#9C9C9C';
export const colorTextPlaceholder = '#989898';
export const colorTextOnPrimary = '#ebf3ea';
export const colorTextOnAccent = '#ffffff';

export const colorDanger = '#e53935';

export const colorBgPage = '#f6f6f6';
export const colorBgSurface = '#ffffff';
export const colorBgInput = '#f3f3f3';
export const colorBgHover = '#f5f5f5';
export const colorBgThumbnail = '#c4c4c4';

export const colorBorder = '#ececeb';
export const colorBorderInput = '#cecece';
export const colorBorderRow = '#e1e1e1';
export const colorBorderDisabled = '#e0e0e0';
export const colorBorderLight = '#EDEDED';
export const colorIconMuted = '#C9C9C9';

/**
 * Маппинг на CSS-переменные.
 * Ключ — имя CSS-переменной (без --), значение — hex.
 */
export const cssColorVariables: Record<string, string> = {
    'color-primary': colorPrimary,
    'color-primary-light': colorPrimaryLight,
    'color-checkbox': colorCheckbox,
    'color-primary-border': colorPrimaryBorder,

    'color-text': colorText,
    'color-text-heading': colorTextHeading,
    'color-text-price': colorTextPrice,
    'color-text-dark': colorTextDark,
    'color-text-secondary': colorTextSecondary,
    'color-text-muted': colorTextMuted,
    'color-text-placeholder': colorTextPlaceholder,
    'color-text-on-primary': colorTextOnPrimary,
    'color-text-on-accent': colorTextOnAccent,

    'color-danger': colorDanger,

    'color-bg-page': colorBgPage,
    'color-bg-surface': colorBgSurface,
    'color-bg-input': colorBgInput,
    'color-bg-hover': colorBgHover,
    'color-bg-thumbnail': colorBgThumbnail,

    'color-border': colorBorder,
    'color-border-input': colorBorderInput,
    'color-border-row': colorBorderRow,
    'color-border-disabled': colorBorderDisabled,
    'color-border-light': colorBorderLight,
    'color-icon-muted': colorIconMuted,
};

/**
 * Инжектирует CSS-переменные в :root элемент документа.
 * Вызывать один раз при старте приложения.
 */
export function injectCssColorVariables(): void {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(cssColorVariables)) {
        root.style.setProperty(`--${name}`, value);
    }
}
