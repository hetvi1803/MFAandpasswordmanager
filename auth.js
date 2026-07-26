function register() {

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let confirm = document.getElementById("confirm").value;

    if (name == "" || email == "" || password == "" || confirm == "") {

        alert("Please fill all fields");

        return;

    }

    if (password != confirm) {

        alert("Passwords do not match");

        return;

    }

    const user = {

        name,

        email,

        password

    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "login.html";

}

function login() {

    let email = document.getElementById("loginEmail").value;

    let password = document.getElementById("loginPassword").value;

    let saved = JSON.parse(localStorage.getItem("user"));

    if (saved == null) {

        alert("No account found.");

        return;

    }

    if (saved.email === email && saved.password === password) {

        // record successful login
        const history = JSON.parse(localStorage.getItem('loginHistory')) || [];
        history.push({ email: email, time: new Date().toISOString(), success: true });
        localStorage.setItem('loginHistory', JSON.stringify(history));

        localStorage.setItem("loggedIn", "true");

        window.location.href = "dashboard.html";

    } else {

        // record failed attempt
        const history = JSON.parse(localStorage.getItem('loginHistory')) || [];
        history.push({ email: email, time: new Date().toISOString(), success: false });
        localStorage.setItem('loginHistory', JSON.stringify(history));

        alert("Invalid Email or Password");

    }

}