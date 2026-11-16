
/* ========================================
   BY.DEV — MAIN JAVASCRIPT
======================================== */

// Получаем HTML-элемент с идентификатором current-year
const yearElement = document.getElementById("current-year");

// Проверяем, существует ли такой элемент
if (yearElement) {

    // Получаем текущий год и записываем его в HTML
    yearElement.textContent = new Date().getFullYear();

}
