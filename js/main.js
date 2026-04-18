const form = document.getElementById("loginForm");
const output = document.getElementById("output");
const userNameInput = document.getElementById("userName");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userName = userNameInput.value;
    const password = passwordInput.value;

    if(!userName) {
        output.innerText = "Please enter your username";
        return
    }

    localStorage.setItem("userName", userName);
    output.innerText = `Welcome ${userName}`;
});

window.addEventListener("load", () => {
    const storedUserName = localStorage.getItem("userName");    
    if (storedUserName) {
        output.innerText = `Welcome back, ${storedUserName}`;
    }
});

const logout = () => {
    localStorage.removeItem("userName");
    location.reload();
    setState(false);

}
