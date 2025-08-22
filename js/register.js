const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const passwordField = document.getElementById('password');
const form = document.getElementById('registerForm');

const usersList = [];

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

    if (!validateField(nameField)) isValid = false;
    if (!validateField(emailField)) isValid = false;
    if (!validateField(passwordField)) isValid = false;

    return isValid;
};

[nameField, emailField, passwordField].forEach((field) => {
    field.addEventListener("input", () => validateField(field));
});

// Load Local Storage 
const userInLocalStorage = JSON.parse(localStorage.getItem('users'));
if (userInLocalStorage) {
    usersList.push(...userInLocalStorage);
}

// Check if email is unique
const isEmailUnique = (email) => {
    return (!usersList.some(user => user.email.toLowerCase() === email.toLowerCase()));
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // check uniqueness
    if (!isEmailUnique(emailField.value)) {
        const errorSpan = emailField.nextElementSibling;
        errorSpan.textContent = "Email already exists";
        emailField.classList.add('error');
        return;
    }

    // add user
    usersList.push({
        id: usersList.length + 1,
        name: nameField.value,
        email: emailField.value,
        password: passwordField.value
    });

    form.reset();
    localStorage.setItem('users', JSON.stringify(usersList));

    window.location.href = 'login.html';
});
