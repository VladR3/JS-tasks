import {Task, Project} from './Project.js';

const project = new Project();

const taskInput = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-task');
const taskList = document.querySelector('#tasks-list');
const filterButtons = document.querySelectorAll('button[data-filter]');

let currentFilter = 'all';

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;

    const task = new Task(text);
    project.addTask(task);
    taskInput.value = '';
    renderTasks();
});


filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});


taskList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const index = li.dataset.index;

    if (e.target.classList.contains('toggle')) {
        project.toggleTask(index);
        renderTasks();
    }

    if (e.target.classList.contains('delete')) {
        project.removeTask(index);
        renderTasks();
    }
});


function renderTasks() {
    taskList.innerHTML = '';
    const tasks = project.getTasks(currentFilter);

    tasks.forEach((task, i) => {
        const li = document.createElement('li');
        li.dataset.index = i;

        li.innerHTML = `
            <span style="text-decoration: ${task.completed ? 'line-through' : 'none'}">${task.text}</span>
            <button class="toggle">${task.completed ? 'Undo' : 'Done'}</button>
            <button class="delete">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

renderTasks();
