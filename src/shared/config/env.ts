// Переменные окружения подставляет webpack (DefinePlugin) на этапе сборки.
// В тестах (Node) это обычный process.env.

/** Подпапка, из которой раздаётся SPA (на GitHub Pages — /tourflow-front/). */
export const BASE_URL: string = process.env.PUBLIC_PATH ?? '/';

/** Адрес gateway бэкенда относительно origin страницы. */
export const API_PREFIX = '/api';
