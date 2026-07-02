// Login Elements
const loginPage = document.getElementById('login-page');
const appPage = document.getElementById('app-page');
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');

// Todo App Elements
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const categorySelect = document.getElementById('todo-category');
const colorInput = document.getElementById('todo-color');
const timerInput = document.getElementById('todo-timer');
const list = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');

// Credentials
const ADMIN_USERNAME = 'omar';
const ADMIN_PASSWORD = '1234';

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let darkMode = localStorage.getItem('theme') === 'dark';
let searchTerm = '';
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function applyTheme() {
  document.body.classList.toggle('dark', darkMode);
  themeToggle.textContent = darkMode ? '☀️ Light' : '🌙 Dark';
}

function renderTodos() {
  list.innerHTML = '';

  const filteredTodos = todos.filter((todo) => {
    const query = searchTerm.toLowerCase();
    return todo.text.toLowerCase().includes(query) || (todo.category || '').toLowerCase().includes(query);
  });

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    li.style.borderLeft = `6px solid ${todo.color || '#4f46e5'}`;

    const content = document.createElement('div');
    content.className = 'task-content';

    const title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = todo.text;

    const meta = document.createElement('div');
    meta.className = 'task-meta';

    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    li.appendChild(checkBox);
    checkBox.style.position = 'absolute';
    checkBox.style.right = '-170px';
    checkBox.style.top = '10px';
    checkBox.style.transform = 'scale(1.7)';

    if (checkBox.checked) {
      li.style.position = 'fixed';
      li.style.top = '10px';
    }


    const badge = document.createElement('span');
    badge.className = 'category-badge';
    badge.textContent = todo.category || 'Personal';

    const timer = document.createElement('span');
    timer.className = 'timer-badge';
    timer.textContent = todo.timer ? `${todo.timer} min` : 'No timer';

    meta.appendChild(badge);
    meta.appendChild(timer);
    content.appendChild(title);
    content.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.value = todo.text;
      editInput.className = 'edit-input';

      const saveBtn = document.createElement('button');
      saveBtn.textContent = 'Save';
      saveBtn.className = 'save-btn';

      const cancelBtn = document.createElement('button');
      cancelBtn.textContent = 'Cancel';
      cancelBtn.className = 'cancel-btn';

      content.innerHTML = '';
      content.appendChild(editInput);
      actions.innerHTML = '';
      actions.appendChild(saveBtn);
      actions.appendChild(cancelBtn);

      saveBtn.addEventListener('click', () => {
        const updatedText = editInput.value.trim();
        if (updatedText) {
          todos[index].text = updatedText;
          saveTodos();
        }
        renderTodos();
      });

      cancelBtn.addEventListener('click', () => {
        renderTodos();
      });
    });

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = todo.completed ? 'Undo' : 'Done';
    toggleBtn.addEventListener('click', () => {
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    actions.appendChild(editBtn);
    actions.appendChild(toggleBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(content);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) return;

  todos.unshift({
    text,
    completed: false,
    category: categorySelect.value,
    color: colorInput.value,
    timer: timerInput.value || ''
  });

  saveTodos();
  renderTodos();
  input.value = '';
  timerInput.value = '';
  input.focus();
});

themeToggle.addEventListener('click', () => {
  darkMode = !darkMode;
  localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  applyTheme();
});

searchInput.addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderTodos();
});

// Login Handlers
function showLoginPage() {
  loginPage.style.display = 'flex';
  appPage.style.display = 'none';
}

function showAppPage() {
  loginPage.style.display = 'none';
  appPage.style.display = 'block';
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    loginError.textContent = '';
    usernameInput.value = '';
    passwordInput.value = '';
    showAppPage();
  } else {
    loginError.textContent = 'Invalid username or password';
  }
});

logoutBtn.addEventListener('click', () => {
  isLoggedIn = false;
  localStorage.setItem('isLoggedIn', 'false');
  usernameInput.value = '';
  passwordInput.value = '';
  loginError.textContent = '';
  showLoginPage();
});

// Initialize
if (isLoggedIn) {
  showAppPage();
} else {
  showLoginPage();
}

applyTheme();
renderTodos();
