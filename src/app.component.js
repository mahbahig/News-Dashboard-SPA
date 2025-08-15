import { navbarComponent } from "./app/components/navbar/navbar.component.js";
import { replaceTag } from "./app/services/replaceTags.js";

export const appComponent = async () => {
    const html = await fetch("src/app.component.html");
    replaceTag("app-navbar", navbarComponent);
    return await html.text();
}
