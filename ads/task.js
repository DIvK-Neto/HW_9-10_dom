document.addEventListener("DOMContentLoaded", () => {
    const rotatorCases = document.querySelectorAll('.rotator__case');
    let currentIndex = 0;

    const changeClass = () => {
        const activeCase = document.querySelector('.rotator__case_active');
        if (activeCase) {
            activeCase.classList.remove('rotator__case_active');
        }

        currentIndex = (currentIndex + 1) % rotatorCases.length;
        const nextCase = rotatorCases[currentIndex];
        const speed = parseInt(nextCase.dataset.speed) || 1000; 
        const color = nextCase.dataset.color || 'black'; // 

        nextCase.classList.add('rotator__case_active');
        nextCase.style.color = color;

        setTimeout(changeClass, speed);
    };

    if (rotatorCases.length > 0) {
        setTimeout(changeClass, parseInt(rotatorCases[0].dataset.speed) || 1000);
    }
});
