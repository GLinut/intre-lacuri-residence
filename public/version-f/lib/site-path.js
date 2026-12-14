const basePath = (globalThis.BASE_PATH) || '';
export function sitePath(path) {
    return `${basePath}${path}`;
}
