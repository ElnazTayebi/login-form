const form = document.getElementById("loginForm");
const output = document.getElementById("output");
const userNameInput = document.getElementById("userName");
const passwordInput = document.getElementById("password");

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
   

    if(!userName) {
        output.innerText = "Please enter your username";
        return
    }

    localStorage.setItem("userName", userName);
    //output.innerText = `Welcome ${userName}`;
    showWelcome(userName);
    setLoggedIn();
});


//logout
logoutBtn.addEventListener("click", () => { 
    localStorage.removeItem("userName");
    setLoggedOut();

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
}



