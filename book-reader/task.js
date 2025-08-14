document.addEventListener("DOMContentLoaded", () => {
    const fontSizes = document.querySelectorAll('.font-size');
    const fontColors = document.querySelectorAll('div.book__control_color a.color');
    const bgColors = document.querySelectorAll('div.book__control_background a.color');
    const book = document.querySelector('.book');

    let bookParams = {
        fontColor: null,
        fontSize: null,
        bgColor: null,
    };

    // Функция для изменения размера шрифта
    fontSizes.forEach(element => {
        element.addEventListener('click', function (event) {
            event.preventDefault();
            const active = document.querySelector('.font-size_active');
            if (active) {
                active.classList.remove('font-size_active');
            }
            element.classList.add('font-size_active');

            const fontSize = element.getAttribute('data-size');
            if (bookParams.fontSize) {
                book.classList.remove(bookParams.fontSize);
            }
            if (fontSize) {
                bookParams.fontSize = `book_fs-${fontSize}`;
                book.classList.add(bookParams.fontSize);
            }
        });
    });

    // Функция для изменения цвета текста
    fontColors.forEach(element => {
        element.addEventListener('click', function (event) {
            event.preventDefault();
            const active = document.querySelector('div.book__control_color a.color_active');
            if (active) {
                active.classList.remove('color_active');
            }
            element.classList.add('color_active');

            const fontColor = element.getAttribute('data-text-color');
            if (bookParams.fontColor) {
                book.classList.remove(bookParams.fontColor);
            }
            if (fontColor) {
                bookParams.fontColor = `book_color-${fontColor}`;
                book.classList.add(bookParams.fontColor);
            }
        });
    });

    // Функция для изменения цвета фона
    bgColors.forEach(element => {
        element.addEventListener('click', function (event) {
            event.preventDefault();
            const active = document.querySelector('div.book__control_background a.color_active');
            if (active) {
                active.classList.remove('color_active');
            }
            element.classList.add('color_active');

            const bgColor = element.getAttribute('data-bg-color');
            if (bookParams.bgColor) {
                book.classList.remove(bookParams.bgColor);
            }
            if (bgColor) {
                bookParams.bgColor = `book_bg-${bgColor}`;
                book.classList.add(bookParams.bgColor);
            }
        });
    });
});
