import { env } from "../../environment/environment.js";

export const registerComponent = async () => {
    const html = await fetch(env.htmlComponent("register"));
    return await html.text();
};

const validateRegisterData = () => {
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;

    const message = document.querySelector("#message");

    if (!email || !password) {
        message.innerHTML = "Please fill in all fields.";
        message.classList.remove("d-none");
        return;
    }

    fetch(env.usersApi.register, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, confirmPassword }),
    }).then((res) => res.json()).then((data) => {
            if (data.message == "success") {
                console.log('Registration successful');
                localStorage.setItem("token", JSON.stringify(data.token));
            } else { console.log(data); }
        }).catch((error) => { console.log(error); });
}

window.validateRegisterData = validateRegisterData;