import { env } from "../../environment/environment.js";

export const navbarComponent = async () => {
    const html = await fetch(env.htmlComponent("navbar"));
    return await html.text();
}