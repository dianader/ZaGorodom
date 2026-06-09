// Функция изменения цвета кнопки при наведении
function changeColor(button) {
    button.style.background = "#ff5722";
    button.style.transform = "scale(1.05)";
}

// Функция возврата цвета кнопки
function resetColor(button) {
    button.style.background = "#4CAF50";
    button.style.transform = "scale(1)";
}

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Анимация появления элементов при прокрутке
window.addEventListener('scroll', function() {
    let elements = document.querySelectorAll('.house-card, .review, .advantage');
    
    elements.forEach(element => {
        let elementPosition = element.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Добавляем начальные стили для анимации
document.addEventListener('DOMContentLoaded', function() {
    let animatedElements = document.querySelectorAll('.house-card, .review, .advantage');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease-out';
    });
});

// Маска для телефона (простая)
let phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') {
                value = value.substring(1);
            }
            let formattedValue = '+7';
            if (value.length > 0) {
                formattedValue += ' (' + value.substring(0, 3);
            }
            if (value.length >= 3) {
                formattedValue += ') ' + value.substring(3, 6);
            }
            if (value.length >= 6) {
                formattedValue += '-' + value.substring(6, 8);
            }
            if (value.length >= 8) {
                formattedValue += '-' + value.substring(8, 10);
            }
            e.target.value = formattedValue;
        }
    });
}