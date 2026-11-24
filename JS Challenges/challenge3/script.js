const form = document.getElementById('task-form');
const input = document.getElementById('task');
const submitBtn = document.getElementById('submit');
const list = document.getElementById('tasks');

const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = input.value.trim();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTask(task)
    input.value = '';
    submitBtn.disabled = true;
})

tasks.forEach(renderTask);

function renderTask (task) {
    const item = document.createElement('li');
    item.textContent = task
    list.append(item)
}

input.addEventListener('input', () => {
    submitBtn.disabled = input.value.trim().length === 0;
})

