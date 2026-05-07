document.addEventListener('DOMContentLoaded', function () {
    var taskForm = document.getElementById('taskForm');
    var taskInput = document.getElementById('taskInput');
    var taskList = document.getElementById('taskList');
    var tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function createTaskItem(task) {
        var taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        if (task.completed) {
            taskItem.classList.add('completed');
        }
        taskItem.dataset.id = task.id;
        var taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task.text;
        var completeButton = document.createElement('button');
        completeButton.type = 'button';
        completeButton.textContent = 'Done';
        completeButton.className = 'btn-icon';
        completeButton.addEventListener('click', function () {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });
        var deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'btn-icon';
        deleteButton.addEventListener('click', function () {
            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });
            saveTasks();
            renderTasks();
        });

        taskItem.appendChild(completeButton);
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteButton);
        return taskItem;
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach(function (task) {
            taskList.appendChild(createTaskItem(task));
        });
    }

    function addTask(text) {
        var newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
    }
    taskForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var text = taskInput.value.trim();
        if (!text) {
            return;
        }
        addTask(text);
        taskInput.value = '';
        taskInput.focus();
    });
    renderTasks();
});