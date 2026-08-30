// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

// add your code here
const ul = document.querySelector('ul');
const dialog = document.querySelector('dialog');
const addBtn = document.querySelector('.add-btn');
const form = document.querySelector('form');
const inputTask = document.querySelector('input[type="text"]');

let nextId = 6;

function createTodoItem(todo) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = 'todo-' + todo.id;
  checkbox.checked = todo.completed;

  const label = document.createElement('label');
  label.htmlFor = 'todo-' + todo.id;
  label.textContent = todo.task;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  checkbox.addEventListener('change', function () {
    todo.completed = checkbox.checked;
    console.log(todoList);
  });

  deleteBtn.addEventListener('click', function () {
    const index = todoList.indexOf(todo);

    if (index !== -1) {
      todoList.splice(index, 1);
    }

    ul.removeChild(li);

    console.log(todoList);
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(deleteBtn);

  return li;
}

for (const todo of todoList) {
  ul.appendChild(createTodoItem(todo));
}

addBtn.addEventListener('click', function () {
  dialog.showModal();
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (inputTask.value !== '') {
    const newTodo = {
      id: nextId,
      task: inputTask.value,
      completed: false,
    };

    nextId++;

    todoList.push(newTodo);

    ul.appendChild(createTodoItem(newTodo));

    console.log(todoList);

    form.reset();
    dialog.close();
  }
});
