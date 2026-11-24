const countDisplay = document.querySelector('.count');
const incBtn = document.getElementById('inc-btn');
const decBtn = document.getElementById('dec-btn');

let count = 0;

incBtn.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});

decBtn.addEventListener('click', () => {
    count--;
    countDisplay.textContent = count;
});