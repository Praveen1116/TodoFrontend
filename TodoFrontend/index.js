const input = document.querySelector("input");
const button = document.querySelector("button");
const container = document.querySelector("#container");

const h1 = document.createElement("h1");
h1.innerHTML = "Your Todos....";

function deleteTodo(todoDiv) {
    todoDiv.remove();
    if(container.querySelectorAll(".todo-items").length === 0) {
        h1.remove();
    }
}

function editTodo(titleHead, editBtn, deleteBtn) {

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = titleHead.textContent;
    editInput.className = "edit-input";
    titleHead.replaceWith(editInput);

    const saveBtn = document.createElement("button");
    saveBtn.className = "edit";
    saveBtn.innerHTML = "Save";

    editBtn.replaceWith(saveBtn);

    saveBtn.onclick = function() {
        const newTitleHead = document.createElement("div");
        newTitleHead.className = "title-head";
        newTitleHead.innerHTML = editInput.value;
        editInput.replaceWith(newTitleHead);

        saveBtn.replaceWith(editBtn);

        editBtn.onclick = function() {
            editTodo(newTitleHead, editBtn, deleteBtn);
        };
    };
    
    editInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            saveBtn.click();
        }
    });
}

function addTodo() {
    const title = input.value;

    if(!title) return;

    if(!container.contains(h1)) {
        container.appendChild(h1);
    }

    const newDivEl = document.createElement("div");
    newDivEl.className = "todo-items";

    const titleHead = document.createElement("div");
    titleHead.className = "title-head";
    titleHead.innerHTML = title;

    newDivEl.appendChild(titleHead);

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.innerHTML = "Edit";
    editBtn.onclick = function() {
        editTodo(titleHead, editBtn, deleteBtn);
    }
    newDivEl.appendChild(editBtn);
    
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "newDelete";
    deleteBtn.innerHTML = "Delete";
    deleteBtn.onclick = function() {
        deleteTodo(newDivEl);
    }
    newDivEl.appendChild(deleteBtn);

    container.insertBefore(newDivEl, h1.nextSibling);

    input.value = "";
    
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            addTodo();
        }
    });
}