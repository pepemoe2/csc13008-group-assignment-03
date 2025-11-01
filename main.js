let todos = [];

// Load todos from localStorage
function loadTodos() {
    const saved = localStorage.getItem('todos');
    todos = saved ? JSON.parse(saved) : [];
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Render tasks list to screen
function render() {
    const taskList = document.getElementById('taskList');
    
    // if no stasks, show empty state
    if (todos.length === 0) {
        taskList.innerHTML = `
            <div class="text-center py-10">
                <div class="text-6xl mb-4 opacity-50">📋</div>
                <p class="text-xl font-semibold mb-2 text-white">Chưa có công việc nào</p>
                <span class="text-sm text-white/80">Thêm công việc đầu tiên của bạn!</span>
            </div>
        `;
        return;
    }
    
    // Render each task
    // Map every "todo" object into an HTML block (div) that shows:
    //      a checkbox (for marking completed tasks)
    //      the task text (with line-through if completed)
    //      two buttons: edit and delete
    // `${todo.completed ? '...' : ''}` is a conditional (ternary) operator
    // used to apply different CSS classes depending on the task’s state.
    taskList.innerHTML = todos.map((todo, index) => `
        <div class="flex items-center gap-3 p-4 bg-white/30 backdrop-blur-sm rounded-xl hover:translate-x-1 transition-all ${todo.completed ? 'opacity-60' : ''}">
            <input 
                type="checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${index})"
                class="w-6 h-6 cursor-pointer accent-green-600"
            />
            <span class="flex-1 text-base text-white break-words ${todo.completed ? 'line-through text-white/60' : ''}">
                ${todo.text}
            </span>
            <button 
                onclick="editTodo(${index})"
                class="w-9 h-9 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 hover:scale-110 transition-all flex items-center justify-center text-lg"
                title="Chỉnh sửa"
            >
                ✏️
            </button>
            <button 
                onclick="deleteTodo(${index})"
                class="w-9 h-9 bg-red-500 text-white rounded-lg hover:bg-red-600 hover:scale-110 transition-all flex items-center justify-center text-lg"
                title="Xóa"
            >
                🗑️
            </button>
        </div>
    `).join('');
}

// Adđ new task
function addTodo() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (!text) {
        alert('Vui lòng nhập công việc!');
        return;
    }
    
    // Add to array
    todos.push({
        text: text,
        completed: false,
        id: Date.now()
    });
    
    // Clear input
    input.value = '';
    
    // Save and re-render
    saveTodos();
    render();
}

// Delete todo
function deleteTodo(index) {
    if (confirm('Bạn có chắc muốn xóa công việc này?')) {
        todos.splice(index, 1);
        saveTodos();
        render();
    }
}

// Delete all completed todos
function clearCompleted() {
    const completedCount = todos.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        alert('Không có công việc nào đã hoàn thành!');
        return;
    }
    
    if (confirm(`Xóa ${completedCount} công việc đã hoàn thành?`)) {
        todos = todos.filter(t => !t.completed);
        saveTodos();
        render();
    }
}

// Delete all todos
function clearAll() {
    if (todos.length === 0) {
        alert('Danh sách đã trống!');
        return;
    }
    
    if (confirm('Xóa tất cả công việc? Hành động này không thể hoàn tác!')) {
        todos = [];
        saveTodos();
        render();
    }
}

// Toggle todo completed state
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    render();
}

// Edit todo
function editTodo(index) {
    const newText = prompt('Nhập nội dung mới:', todos[index].text);
    
    // If user cancelled
    if (newText === null) return;
    
    // Check not empty
    if (!newText.trim()) {
        alert('Nội dung không được để trống!');
        return;
    }
    
    // Update
    todos[index].text = newText.trim();
    saveTodos();
    render();
}

// Create app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Load data from localStorage
    loadTodos();
    
    // Render first time
    render();
    
    // Take elements
    const addBtn = document.getElementById('addBtn');
    const taskInput = document.getElementById('taskInput');
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');
    const clearAllBtn = document.getElementById('clearAllBtn');
    
    // Event: Click Thêm button
    addBtn.addEventListener('click', addTodo);
    
    // Event: Enter to add task
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    // Event: Delete completed tasks
    clearCompletedBtn.addEventListener('click', clearCompleted);
    
    // Event: Delete all
    clearAllBtn.addEventListener('click', clearAll);
});
