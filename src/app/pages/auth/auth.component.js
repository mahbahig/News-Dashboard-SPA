import { loginComponent } from "../../components/login/login.component.js";
import { registerComponent } from "../../components/register/register.component.js";
import { env } from "../../environment/environment.js";
import { replaceTag } from "../../services/replaceTags.js";

const changePage = async (page) => {
    const currentPage = document.querySelector("#currentPage");
    switch (page) {
        case "login":
            currentPage.innerHTML = await loginComponent();
            break;
        case "register":
            currentPage.innerHTML = await registerComponent();
    }
}
window.changePage = changePage;

export const authComponent = async () => {
    const html = await fetch(env.htmlPage("auth"));
    replaceTag("app-login", loginComponent);
    return await html.text();
};

