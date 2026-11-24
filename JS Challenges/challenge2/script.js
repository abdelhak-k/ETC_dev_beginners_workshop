const dropDown = document.getElementById('color-select');
const text = document.querySelector('h1');
const btn = document.getElementById('theme-btn');

dropDown.addEventListener('change', (e) => {
    text.style.color = e.target.value
})


btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
})

