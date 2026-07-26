const user = JSON.parse(localStorage.getItem("user"));

if (user) {

    document.getElementById("userName").innerText = user.name;

}

const passwordList = JSON.parse(localStorage.getItem("passwords")) || [];

document.getElementById("passwordCount").innerText = passwordList.length;

// Render login history (if present)
const loginHistory = JSON.parse(localStorage.getItem("loginHistory")) || [];
const historyListEl = document.getElementById("loginHistory");
if (historyListEl) {
    // show most recent first
    loginHistory.slice().reverse().forEach(entry => {
        const li = document.createElement('li');
        const when = new Date(entry.time).toLocaleString();
        const who = entry.email ? ` (${entry.email})` : '';
        li.innerText = `${entry.success ? '✅' : '❌'} ${when}${who}`;
        historyListEl.appendChild(li);
    });
}

document.getElementById("logoutBtn").onclick = function () {

    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";

}

document.getElementById("vaultBtn").onclick = function () {

    window.location.href = "vault.html";

}