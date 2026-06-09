// Проверка формы регистрации
document.getElementById('registerForm').onsubmit = function(event) {
    event.preventDefault();
    
    let isValid = true;
    
    
    let login = document.getElementById("login").value.trim();
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value.trim();
    
    // Очищаем предыдущие ошибки
    document.getElementById("errorLogin").textContent = "";
    document.getElementById("errorPassword").textContent = "";
    document.getElementById("errorEmail").textContent = "";
    
    // Проверка логина
    if (!login) {
        document.getElementById("errorLogin").textContent = "Введите логин";
        isValid = false;
    } else if (login.length < 3) {
        document.getElementById("errorLogin").textContent = "Логин должен быть не менее 3 символов";
        isValid = false;
    }
    
    // Проверка пароля
    if (!password) {
        document.getElementById("errorPassword").textContent = "Введите пароль";
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("errorPassword").textContent = "Пароль должен быть не менее 6 символов";
        isValid = false;
    }
    
    // Проверка email
    if (!email) {
        document.getElementById("errorEmail").textContent = "Введите email";
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById("errorEmail").textContent = "Введите корректный email";
        isValid = false;
    }
    
    // Если всё правильно, отправляем форму
    if (isValid) {
        alert("Регистрация успешна! Добро пожаловать, " + login + "!");
        // Здесь можно раскомментировать для реальной отправки
        // this.submit();
    }
};

// Функция проверки email
function validateEmail(email) {
    const re = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    return re.test(String(email).toLowerCase());
}

// Дополнительная проверка в реальном времени
document.getElementById('login').onblur = function() {
    let login = this.value.trim();
    if (login && login.length < 3) {
        document.getElementById("errorLogin").textContent = "Логин слишком короткий";
    }
};

document.getElementById('password').onblur = function() {
    let password = this.value;
    if (password && password.length < 6) {
        document.getElementById("errorPassword").textContent = "Пароль слишком короткий";
    }
};

document.getElementById('email').onblur = function() {
    let email = this.value.trim();
    if (email && !validateEmail(email)) {
        document.getElementById("errorEmail").textContent = "Некорректный email";
    }
};