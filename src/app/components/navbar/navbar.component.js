export const navbarComponent = async () => {
    const html = await fetch('src/app/components/navbar/navbar.component.html');
    const navbar = await html.text();
    return navbar;
}