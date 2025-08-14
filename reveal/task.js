document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.getElementsByClassName('reveal');
    const innerHeight = window.innerHeight;

    const checkVisibility = () => {
        Array.from(revealElements).forEach(element => {
            const rect = element.getBoundingClientRect();
            const { top, bottom } = rect;
            if (top < innerHeight && bottom > 0) {
                element.classList.add('reveal_active');
            } else {
                element.classList.remove('reveal_active');
            }
        });
    };

    // Используем requestAnimationFrame для оптимизации
    const onScroll = () => {
        requestAnimationFrame(checkVisibility);
    };

    document.addEventListener('scroll', onScroll);
    // Проверяем видимость элементов при загрузке страницы
    checkVisibility();
});
