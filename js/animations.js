
/* ========================================
   BY.DEV — ANIMATIONS
======================================== */

// Логика анимаций будет реализована на этапе 2

/* ========================================
   BY.DEV — ANIMATIONS
======================================== */

// Находим все элементы с классом reveal
const revealElements = document.querySelectorAll(".reveal");

// Проверяем поддержку Intersection Observer
if ("IntersectionObserver" in window) {

    // Создаём наблюдатель
    const observer = new IntersectionObserver((entries, observer) => {

        // Перебираем наблюдаемые элементы
        entries.forEach((entry) => {

            // Проверяем, появился ли элемент в области просмотра
            if (entry.isIntersecting) {

                // Показываем элемент
                entry.target.classList.add("visible");

                // Прекращаем наблюдение за этим элементом
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    // Подключаем наблюдатель ко всем элементам
    revealElements.forEach((element) => {

        observer.observe(element);

    });

} else {

    // Если браузер не поддерживает API,
    // просто показываем все элементы
    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}
