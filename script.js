const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");

let currentFilter = "all";

// 2. Cargamos las tareas guardadas
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 3. Guardar tareas en LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. Mostrar las tareas en pantalla
function renderTasks() {

    taskList.innerHTML = "";
    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        // Contenedor de la tarea con estilos de tarjeta Tailwind
        const taskElement = document.createElement("div");
        taskElement.className = "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition";

        // Texto de la tarea
        const taskText = document.createElement("span");
        taskText.textContent = task.title;
        taskText.className = task.completed
            ? "line-through text-slate-400 font-medium break-words"
            : "text-slate-800 font-medium break-words";

        // Contenedor para agrupar los botones de acción
        const actionsContainer = document.createElement("div");
        actionsContainer.className = "flex items-center gap-2 shrink-0";

        // Botón completar / deshacer
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Deshacer" : "Completar";
        completeButton.className = task.completed
            ? "px-3 py-1.5 text-xs font-medium rounded-md bg-amber-100 text-amber-700 hover:bg-amber-200 transition cursor-pointer"
            : "px-3 py-1.5 text-xs font-medium rounded-md bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition cursor-pointer";

        completeButton.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Botón eliminar
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Eliminar";
        deleteButton.className = "px-3 py-1.5 text-xs font-medium rounded-md bg-rose-100 text-rose-700 hover:bg-rose-200 transition cursor-pointer";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        actionsContainer.appendChild(completeButton);
        actionsContainer.appendChild(deleteButton);

        taskElement.appendChild(taskText);
        taskElement.appendChild(actionsContainer);

        taskList.appendChild(taskElement);
    });

    updateStatistics();
}

// 5. Añadir una nueva tarea
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

// 6. Actualizar estadísticas
function updateStatistics() {

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    totalTasks.textContent = total;
    pendingTasks.textContent = pending;
    completedTasks.textContent = completed;
}

// 7. Mostrar las tareas al iniciar
renderTasks();
taskElement.className = "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 bg-brand-surface rounded-[7px] border border-brand-border/50";

taskText.className = task.completed
    ? "line-through text-[#999] flex-1"
    : "text-brand-text flex-1";

// Botón completar
completeButton.className = "bg-brand-primary hover:bg-brand-hover text-white py-2 px-3.5 rounded-[7px] cursor-pointer text-xs transition-colors";

// Botón eliminar
deleteButton.className = "bg-rose-600 hover:bg-rose-700 text-white py-2 px-3.5 rounded-[7px] cursor-pointer text-xs transition-colors";

// SISTEMA DE FILTROS
const filterButtons = document.querySelectorAll(".filter-btn");

const activeClasses = ["bg-brand-primary", "text-white"];
const inactiveClasses = ["bg-brand-pill", "text-brand-text", "hover:bg-brand-primary", "hover:text-white"];

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active", ...activeClasses);
            btn.classList.add(...inactiveClasses);
        });

        button.classList.add("active", ...activeClasses);
        button.classList.remove(...inactiveClasses);

        renderTasks();
    });
});