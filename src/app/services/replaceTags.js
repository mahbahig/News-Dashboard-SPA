export const replaceTag = async (tagSelector, component) => {
    const res = await component();
    if (!res) throw new Error(`Failed to load ${tagSelector}`);
    const element = document.querySelector(tagSelector);
    if (element) {
        element.outerHTML = res;
    }
};