const todos = [
 { id: 1, task: "Mua bánh chưng", done: false },
 { id: 2, task: "Dọn nhà đón Tết", done: false },
 { id: 3, task: "Gói bánh chưng", done: false },
 { id: 4, task: "Trang trí nhà cửa", done: false }
];

let data = localStorage.getItem("myTodos");

if (!data) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
    data = JSON.stringify(todos);
}

let todoArr = JSON.parse(data);

let list = document.getElementById("todoList");

todoArr.forEach(todo => {
    let div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
        <span>🌸 ${todo.task}</span>
        <span class="status">Chưa làm</span>
    `;

    list.appendChild(div);
});