import { t } from 'i18next';

export function __(key, replace?: Record<any,any>) {
    return t(key, replace);
}