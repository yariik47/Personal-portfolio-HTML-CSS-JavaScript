
/* ========================================
   BY.DEV — NAVIGATION
======================================== */

// Логика навигации будет реализована на этапе 2

/* ========================================
   BY.DEV — NAVIGATION
======================================== */

// Получаем кнопку мобильного меню
const menuToggle = document.getElementById("menu-toggle");

// Получаем список навигационных ссылок
const navLinks = document.getElementById("nav-links");

// Проверяем, существуют ли элементы
if (menuToggle && navLinks) {

    // Обрабатываем нажатие на кнопку
    menuToggle.addEventListener("click", () => {

        // Переключаем класс active
        const isOpen = navLinks.classList.toggle("active");

        // Обновляем состояние для доступности
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Закрываем меню после выбора раздела
    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}
