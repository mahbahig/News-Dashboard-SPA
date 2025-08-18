import { appComponent } from "./src/app.component.js";

const root = document.querySelector('app-root');

document.addEventListener('DOMContentLoaded', async () => {
    root.innerHTML = await appComponent();
});