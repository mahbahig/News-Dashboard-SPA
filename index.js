import { appComponent } from "./src/app.component.js";

const root = document.querySelector('app-root');

document.addEventListener('DOMContentLoaded', async () => {
    // let html = await appComponent();
    root.innerHTML = await appComponent();
});