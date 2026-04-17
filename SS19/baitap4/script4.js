const inputBox = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");
const pendingNumb = document.querySelector("#pending-tasks");
const deleteAllBtn = document.querySelector("#clear-all");

// Load dữ liệu khi trang web mở lên
showTasks();

addBtn.onclick = () => {
    let userData = inputBox.value;
    let getLocalStorage = localStorage.getItem("New Todo");
    let listArr = getLocalStorage ? JSON.parse(getLocalStorage) : [];
    
    if(userData.trim() != 0){
        listArr.push(userData); // Thêm task mới
        localStorage.setItem("New Todo", JSON.stringify(listArr));
        showTasks();
        inputBox.value = ""; 
    }
}

// Hàm hiển thị danh sách
function showTasks(){
    let getLocalStorage = localStorage.getItem("New Todo");
    let listArr = getLocalStorage ? JSON.parse(getLocalStorage) : [];
    
    pendingNumb.textContent = listArr.length; // Cập nhật số lượng task
    let newLiTag = '';
    listArr.forEach((element, index) => {
        newLiTag += `<li> ${element} <span class="icon" onclick="deleteTask(${index})">🗑️</span></li>`;
    });
    todoList.innerHTML = newLiTag; 
}

// Chức năng XÓA (Delete)
function deleteTask(index){
    let getLocalStorage = localStorage.getItem("New Todo");
    let listArr = JSON.parse(getLocalStorage);
    listArr.splice(index, 1); // Xóa 1 phần tử tại vị trí index
    localStorage.setItem("New Todo", JSON.stringify(listArr));
    showTasks();
}

// Chức năng XÓA TẤT CẢ
deleteAllBtn.onclick = () => {
    if(confirm("Xóa toàn bộ danh sách?")){
        localStorage.setItem("New Todo", JSON.stringify([]));
        showTasks();
    }
}
