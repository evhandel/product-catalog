/**
 * Система отступов проекта. Базовая единица: 4px.
 * Используется как CSS-переменные через injectCssSpacingVariables().
 */

export const space0 = '0px';
export const space1 = '4px';
export const space2 = '8px';
export const space3 = '12px';
export const space4 = '16px';
export const space5 = '20px';
export const space6 = '24px';
export const space8 = '32px';
export const space10 = '40px';
export const space12 = '48px';

export const cssSpacingVariables: Record<string, string> = {
    'space-0': space0,
    'space-1': space1,
    'space-2': space2,
    'space-3': space3,
    'space-4': space4,
    'space-5': space5,
    'space-6': space6,
    'space-8': space8,
    'space-10': space10,
    'space-12': space12,
};

export function injectCssSpacingVariables(): void {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(cssSpacingVariables)) {
        root.style.setProperty(`--${name}`, value);
    }
}
