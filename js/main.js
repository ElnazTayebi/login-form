/* const form = document.getElementById("loginForm");
const output = document.getElementById("output");
const userNameInput = document.getElementById("userName");
const passwordInput = document.getElementById("password");
const logoutBtn = document.getElementById("logoutBtn");


//when the page is fully loaded
window.addEventListener("load", () => {
    const user = localStorage.getItem("userName");
    if (user) {
        showWelcome(user);
        setLoggedIn();
    } else {
        setLoggedOut();
    }
});

//login
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userName = userNameInput.value;


    if (!userName) {
        output.innerText = "Please enter your username";
        return
    }

    localStorage.setItem("userName", userName);
    showWelcome(userName);
    setLoggedIn();
});


//logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userName");
    output.innerText = "You have been logged out.";
    userNameInput.value = "";
    setLoggedOut();
});


//ui functions
function showWelcome(userName) {
    output.innerText = `Welcome ${userName}`;
}

function setLoggedIn() {
    document.body.classList.remove("logged-out");
    document.body.classList.add("logged-in");
}

function setLoggedOut() {
    document.body.classList.remove("logged-in");
    document.body.classList.add("logged-out");
} */

function createAuthApp() {
    const form = document.getElementById("loginForm");
    const output = document.getElementById("output");
    const userNameInput = document.getElementById("userName");
    const passwordInput = document.getElementById("password");
    const logoutBtn = document.getElementById("logoutBtn"); 

    function checkUser() {
        const user = localStorage.getItem("userName");
        if (user) {
            showWelcome(user);
            setLoggedIn();
        } else {
            setLoggedOut();
        }
    }

    function handleLogin(event) {
        event.preventDefault();
        const storedUser = localStorage.getItem("userName"); 
        if (storedUser) {
            output.innerText = `${storedUser} is already logged in. Please log out first.`;
            return;
        }
            
        const userName = userNameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!userName || !password) {
            output.innerText = "Please enter your username and password.";
            return;
        }   
        localStorage.setItem("userName", userName);
        showWelcome(userName);
        setLoggedIn();
    }   

    function handleLogout() {
        localStorage.removeItem("userName");
        output.innerText = "You have been logged out.";
        userNameInput.value = "";
        passwordInput.value = "";
        setLoggedOut();
    }

    function showWelcome(userName) {
        output.innerText = `Welcome ${userName}`;
    }

    function setLoggedIn() {
        document.body.classList.remove("logged-out");
        document.body.classList.add("logged-in");
    }   

    function setLoggedOut() {
        document.body.classList.remove("logged-in");
        document.body.classList.add("logged-out");
    }

    function init() {
        window.addEventListener("load", checkUser);
        form.addEventListener("submit", handleLogin);
        logoutBtn.addEventListener("click", handleLogout);
    }

return {
    init
};
}

const app = createAuthApp();
app.init();