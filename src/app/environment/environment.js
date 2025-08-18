export const env = {
    htmlComponent: (component) => `src/app/components/${component}/${component}.component.html`,
    htmlPage: (page) => `src/app/pages/${page}/${page}.component.html`,
    baseApiUrl: "http://localhost:3000/api/v1",
    usersApi: {
        login: "http://localhost:3000/api/v1/users/login",
        register: "http://localhost:3000/api/v1/users/signup",
        logout: "http://localhost:3000/api/v1/users/logout",
        profile: "http://localhost:3000/api/v1/users/profile"
    }
}