/**
 * Система теней проекта.
 * CSS-переменные инжектируются через injectCssShadowVariables().
 */

export const shadowLogo = '0 12px 8px rgba(0,0,0,0.03), 0 0 0 2px var(--color-bg-surface)';
export const shadowButton = 'inset 0 -2px 1px rgba(0,0,0,0.08), 0 8px 8px rgba(54,122,255,0.03)';
export const shadowRowAccent = 'inset 3px 0 0 0 var(--color-checkbox)';
export const shadowPagination = '0 20px 50px rgba(0,0,0,0.12)';

export const cssShadowVariables: Record<string, string> = {
    'shadow-logo': shadowLogo,
    'shadow-button': shadowButton,
    'shadow-row-accent': shadowRowAccent,
    'shadow-pagination': shadowPagination,
};

export function injectCssShadowVariables(): void {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(cssShadowVariables)) {
        root.style.setProperty(`--${name}`, value);
    }
}
