const form = document.getElementById("registerForm");
const submitBtn = document.getElementById("submitBtn");

// Валідаційні правила
const fields = {
    firstName: {
        el: document.getElementById("firstName"),
        regex: /^[A-ZА-ЯІЇЄ][a-zа-яіїє]+$/,
        errorMsg: "Ім'я повинно починатися з великої літери та містити лише літери."
    },
    lastName: {
        el: document.getElementById("lastName"),
        regex: /^[A-ZА-ЯІЇЄ][a-zа-яіїє]+$/,
        errorMsg: "Прізвище повинно починатися з великої літери та містити лише літери."
    },
    email: {
        el: document.getElementById("email"),
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        errorMsg: "Невірний формат e-mail."
    },
    password: {
        el: document.getElementById("password"),
        regex: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/,
        errorMsg: "Пароль має містити 8 символів, велику літеру, малу літеру, цифру та спецсимвол."
    }
};

// Жива валідація
Object.values(fields).forEach(field => {
    field.el.addEventListener("input", () => validateField(field));
});

// Функція валідації
function validateField(field) {
    const value = field.el.value.trim();
    const errorEl = field.el.parentElement.querySelector(".error");

    if (field.regex.test(value)) {
        field.el.classList.add("valid");
        field.el.classList.remove("invalid");
        errorEl.textContent = "";
    } else {
        field.el.classList.add("invalid");
        field.el.classList.remove("valid");
        errorEl.textContent = field.errorMsg;
    }

    checkFormStatus();
}

// Увімкнути кнопку, якщо все валідно
function checkFormStatus() {
    const allValid = Object.values(fields).every(field =>
        field.regex.test(field.el.value.trim())
    );

    submitBtn.disabled = !allValid;
    submitBtn.classList.toggle("active", allValid);
}

// Показати/сховати пароль
document.getElementById("showPass").addEventListener("change", function () {
    document.getElementById("password").type = this.checked ? "text" : "password";
});

// Обробка відправки
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
        firstName: fields.firstName.el.value,
        lastName: fields.lastName.el.value,
        email: fields.email.el.value,
        password: fields.password.el.value
    };

    console.log("Введені дані:", data);
    alert("Форма успішно відправлена!");
});
