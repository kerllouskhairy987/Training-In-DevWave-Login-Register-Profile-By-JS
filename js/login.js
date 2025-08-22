const emailField = document.getElementById('email');
const passwordField = document.getElementById('password');
const form = document.getElementById('loginForm');
const showLoginError = document.getElementById('showLoginError');

// Start Validation
const validateField = (field) => {
    const errorSpan = field.nextElementSibling;
    if (field.value.trim() === "") {
        errorSpan.textContent = "Required field";
        field.classList.add('error');
        return false;
    } else {
        errorSpan.textContent = "";
        field.classList.remove('error');
        return true;
    }
};

const validateForm = () => {
    let isValid = true;

    if (!validateField(emailField)) isValid = false;
    if (!validateField(passwordField)) isValid = false;

    return isValid;
};

[emailField, passwordField].forEach((field) => {
    field.addEventListener("input", () => validateField(field));
});
// End Validation

const usersInLocalStorage = JSON.parse(localStorage.getItem('users')) || [];

// Submission Login Form
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    let loginUser = usersInLocalStorage?.find((user) => user.email === emailField.value);

    if (loginUser && loginUser.email === emailField.value && loginUser.password === passwordField.value) {
        localStorage.setItem('userId', loginUser.id)
        window.location.href = 'profile.html';
        showLoginError.classList.remove("showLoginError")

    } else {
        showLoginError.classList.add("showLoginError")
        return;
    }

})