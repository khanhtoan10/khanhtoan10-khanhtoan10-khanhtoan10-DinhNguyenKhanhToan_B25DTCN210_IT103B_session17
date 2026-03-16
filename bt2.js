const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false }
];

let todos = JSON.parse(localStorage.getItem("myTodos"));

if (!todos) {
    todos = initialTodos;
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

const list = document.getElementById("todoList");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const stats = document.getElementById("stats");

function save() {
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

function updateStats() {

    let total = todos.length;

    let done = todos.filter(function (t) {
        return t.done;
    }).length;

    let percent = total ? Math.round(done / total * 100) : 0;

    stats.innerText =
        "Tổng công việc: " +
        total +
        " | Đã hoàn thành: " +
        done +
        " (" +
        percent +
        "%)";
}

function render() {

    list.innerHTML = "";

    if (todos.length === 0) {

        list.innerHTML = "<p>Chưa có công việc nào</p>";

        updateStats();

        return;
    }

    todos.forEach(function (todo, index) {

        let div = document.createElement("div");

        div.className = "item";

        if (todo.done) {
            div.classList.add("done");
        }

        div.innerHTML =
            `
        <span class="circle">${todo.done ? "✓" : ""}</span>
        <span class="task">${todo.task}</span>

        <div class="actions">
            <span class="edit">✏️</span>
            <span class="delete">🗑️</span>
        </div>
        `;

        div.onclick = function (e) {

            if (
                e.target.classList.contains("edit") ||
                e.target.classList.contains("delete")
            ) {
                return;
            }

            todos[index].done = !todos[index].done;

            save();

            render();
        };

        div.querySelector(".delete").onclick = function (e) {

            e.stopPropagation();

            if (confirm("Bạn có chắc muốn xóa công việc này?")) {

                todos.splice(index, 1);

                save();

                render();
            }
        };

        div.querySelector(".edit").onclick = function (e) {

            e.stopPropagation();

            let taskSpan = div.querySelector(".task");

            let inputEdit = document.createElement("input");

            inputEdit.value = todo.task;

            taskSpan.replaceWith(inputEdit);

            inputEdit.focus();

            inputEdit.onkeydown = function (ev) {

                if (ev.key === "Enter") {

                    let value = inputEdit.value.trim();

                    if (value !== "") {

                        todos[index].task = value;

                        save();

                        render();
                    }
                }

                if (ev.key === "Escape") {
                    render();
                }
            };
        };

        list.appendChild(div);
    });

    updateStats();
}

function addTask() {

    let value = input.value.trim();

    if (value === "") {

        alert("Không được để trống");

        return;
    }

    let newTodo = {
        id: Date.now(),
        task: value,
        done: false
    };

    todos.push(newTodo);

    input.value = "";

    save();

    render();
}

addBtn.onclick = addTask;

input.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();
    }
});

clearBtn.onclick = function () {

    if (confirm("Bạn có chắc muốn xóa toàn bộ danh sách?")) {

        todos = [];

        save();

        render();
    }
};

render();