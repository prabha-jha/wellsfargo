function showLogin() {
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

function showSignup() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.remove("hidden");
}

function signup() {

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const username = document.getElementById("signupUsername").value;
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !username || !password) {
        alert("Please fill all the fields.");
        return;
    }

    alert("Account created successfully!");

    showLogin();
}

function login() {

    const username =
        document.getElementById("loginUsername").value;

    const password =
        document.getElementById("loginPassword").value;

    if (!username || !password) {
        document.getElementById("loginMessage").innerText =
            "Please enter username and password.";

        document.getElementById("loginMessage").style.color =
            "red";

        return;
    }

    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("loginPage").classList.add("hidden");

    document.getElementById("dashboardPage").classList.remove("hidden");
}

function logout() {

    document.getElementById("dashboardPage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");

    document.getElementById("loginUsername").value = "";
    document.getElementById("loginPassword").value = "";
}

function showAccount(type, balance) {

    document.getElementById("accountDetails")
        .classList.remove("hidden");

    document.getElementById("detailTitle")
        .innerText = type;

    document.getElementById("detailType")
        .innerText = type;

    document.getElementById("detailBalance")
        .innerText = balance;

    document.getElementById("accountDetails")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function closeDetails() {

    document.getElementById("accountDetails")
        .classList.add("hidden");
}