import { env } from "../../environment/environment.js";

export const loginComponent = async () => {
    const html = await fetch(env.htmlComponent("login"));
    return await html.text();
};

const validateLoginData = () => {
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const message = document.querySelector("#message");

    if (!email || !password) {
        message.innerHTML = "Please fill in all fields.";
        message.classList.remove("d-none");
        return;
    }

    fetch(env.usersApi.login, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    }).then((res) => res.json()).then((data) => {
            if (data.message == "success") {
                console.log('Login successful');
                localStorage.setItem("token", JSON.stringify(data.token));
            } else { console.log(data); }
        }).catch((error) => { console.log(error); });
}

window.validateLoginData = validateLoginData;