import { authComponent } from "./app/pages/auth/auth.component.js";
import { replaceTag } from "./app/services/replaceTags.js";

export const appComponent = async () => {
    const html = await fetch("src/app.component.html");
    replaceTag("app-auth", authComponent);
    return await html.text();
}
