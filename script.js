const loginForm = document.querySelector(".login");
const registerForm = document.querySelector(".register");
const forgotForm = document.querySelector(".forgot");

document.getElementById("toRegister").onclick = () => switchForm(registerForm);
document.getElementById("toForgot").onclick = () => switchForm(forgotForm);
document.getElementById("toLogin1").onclick = () => switchForm(loginForm);
document.getElementById("toLogin2").onclick = () => switchForm(loginForm);

function switchForm(target) {
    [loginForm, registerForm, forgotForm].forEach(form => {
        form.classList.remove("active");
        form.style.left = "100%";
    });

    target.classList.add("active");
    target.style.left = "0";
}