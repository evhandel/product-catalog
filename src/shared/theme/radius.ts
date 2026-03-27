/**
 * Система border-radius проекта.
 * CSS-переменные инжектируются через injectCssRadiusVariables().
 */

export const radiusXsValue = 4;
export const radiusSmValue = 6;
export const radiusMdValue = 8;
export const radiusLgValue = 12;
export const radiusXlValue = 23;
export const radius2xlValue = 34;
export const radius3xlValue = 40;

export const radiusXs = '4px';
export const radiusSm = '6px';
export const radiusMd = '8px';
export const radiusLg = '12px';
export const radiusXl = '23px';
export const radius2xl = '34px';
export const radius3xl = '40px';
export const radiusFull = '9999px';

export const cssRadiusVariables: Record<string, string> = {
    'radius-xs': radiusXs,
    'radius-sm': radiusSm,
    'radius-md': radiusMd,
    'radius-lg': radiusLg,
    'radius-xl': radiusXl,
    'radius-2xl': radius2xl,
    'radius-3xl': radius3xl,
    'radius-full': radiusFull,
};

export function injectCssRadiusVariables(): void {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(cssRadiusVariables)) {
        root.style.setProperty(`--${name}`, value);
    }
}
