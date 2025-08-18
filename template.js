export const _Component = async () => {
    const html = await fetch(env.htmlComponent("login"));
    return await html.text();
};