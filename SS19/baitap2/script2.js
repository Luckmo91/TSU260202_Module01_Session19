// 1. Lấy dữ liệu từ Local Storage hoặc dùng mảng mặc định nếu trống
let courses = JSON.parse(localStorage.getItem("courses")) || [
    { id: 1, content: 'Learn Javascript Session 01', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Anh Bách' },
    { id: 2, content: 'Learn Javascript Session 2', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Lâm th' },
    { id: 3, content: 'Learn CSS Session 1', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Hiếu Ci ớt ớt' }
];

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const btnSubmit = document.querySelector(".btn-submit");
let editId = null;

function renderTasks() {
    let html = "";
    courses.forEach((task, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${task.content}</td>
                <td>${task.dueDate}</td>
                <td>${task.status}</td>
                <td>${task.assignedTo}</td>
                <td>
                    <button class="btn-action" onclick="prepareEdit(${task.id})">Sửa</button>
                    <button class="btn-action" onclick="deleteTask(${task.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
    taskList.innerHTML = html;
    
    localStorage.setItem("courses", JSON.stringify(courses));
}


taskForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const content = document.getElementById("content").value;
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;
    const assignedTo = document.getElementById("assignedTo").value;

    if (editId) {

        const index = courses.findIndex(t => t.id === editId);
        courses[index] = { ...courses[index], content, dueDate, status, assignedTo };
        editId = null; 
        btnSubmit.innerText = "Submit";
    } else {
        const newTask = {
            id: Math.floor(Math.random() * 10000), 
            content,
            dueDate,
            status,
            assignedTo
        };
        courses.push(newTask);
    }

    taskForm.reset(); 
    renderTasks();    
});


function deleteTask(id) {
    if (confirm("Bạn có chắc chắn muốn xóa đầu việc này?")) {
        courses = courses.filter(task => task.id !== id);
        renderTasks();
    }
}


function prepareEdit(id) {
    const task = courses.find(t => t.id === id);
    
    document.getElementById("content").value = task.content;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("status").value = task.status;
    document.getElementById("assignedTo").value = task.assignedTo;

    editId = id; 
    btnSubmit.innerText = "Update"; 
}


renderTasks();
