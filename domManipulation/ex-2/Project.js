
export class Task {
    constructor(text) {
        this.text = text;
        this.completed = false;
    }
}


export class Project {
    constructor() {
        this.loadTasks();
    }

    addTask(task) {
        this.tasks.push(task);
        this.saveTasks();
    }

    removeTask(index) {
        this.tasks.splice(index, 1);
        this.saveTasks();
    }

    toggleTask(index) {
        this.tasks[index].completed = !this.tasks[index].completed;
        this.saveTasks();
    }

    getTasks(filter = 'all') {
        if (filter === 'completed') return this.tasks.filter(t => t.completed);
        if (filter === 'active') return this.tasks.filter(t => !t.completed);
        return this.tasks;
    }

    saveTasks() {
        localStorage.setItem('projectTasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        this.tasks = JSON.parse(localStorage.getItem('projectTasks')) || [];
    }
}
