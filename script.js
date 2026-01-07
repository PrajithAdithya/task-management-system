const form = document.getElementById("taskForm");
const search = document.getElementById("search");
const columns = document.querySelectorAll(".column");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* ---------- ADD TASK ---------- */
form.addEventListener("submit", e => {
    e.preventDefault();

    const task = {
        id: Date.now(),
        title: title.value,
        priority: priority.value,
        dueDate: dueDate.value,
        status: "todo"
    };

    tasks.push(task);
    save();
    render();
    form.reset();
});

/* ---------- RENDER ---------- */
function render() {
    document.querySelectorAll(".task-list").forEach(l => l.innerHTML = "");

    const keyword = search.value.toLowerCase();

    tasks
        .filter(t => t.title.toLowerCase().includes(keyword))
        .forEach(task => {
            const div = document.createElement("div");
            div.className = `task ${task.priority.toLowerCase()}`;
            div.draggable = true;
            div.dataset.id = task.id;

            div.innerHTML = `
        <strong>${task.title}</strong>
        <small>Priority: ${task.priority}</small>
        <small>Due: ${task.dueDate}</small>
      `;

            dragEvents(div);
            document
                .querySelector(`[data-status="${task.status}"] .task-list`)
                .appendChild(div);
        });
}

/* ---------- DRAG & DROP ---------- */
function dragEvents(task) {
    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
    });
}

columns.forEach(column => {
    column.addEventListener("dragover", e => e.preventDefault());

    column.addEventListener("drop", () => {
        const taskEl = document.querySelector(".dragging");
        const id = +taskEl.dataset.id;

        const task = tasks.find(t => t.id === id);
        task.status = column.dataset.status;

        save();
        render();
    });
});

/* ---------- SEARCH ---------- */
search.addEventListener("input", render);

/* ---------- STORAGE ---------- */
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------- INIT ---------- */
render();
