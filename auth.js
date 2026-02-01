// SIGNUP
function signup() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
    window.location.href = "index.html";
}

// LOGIN
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || email !== user.email || password !== user.password) {
        alert("Invalid credentials!");
        return;
    }

    localStorage.setItem("loggedIn", "true");
    window.location.href = "d.html";
}

// AUTH CHECK
function checkAuth() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "index.html";
    } else {
        const user = JSON.parse(localStorage.getItem("user"));
        document.getElementById("userInfo").innerText =
            `Hello, ${user.name} (${user.email})`;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
