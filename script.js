"use strict";

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.querySelector("#addTask");
const taskList = document.getElementById("taskList");

const createTaskElement = (text) => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
};

const handleAddTask = () => {
    const taskText = taskInput.value.trim();
    
    if (!taskText) {
        alert("Поле не може бути порожнім!");
        return;
    }

    const newTask = createTaskElement(taskText);
    taskList.appendChild(newTask);
    
    console.log(`Додано нове завдання: "${taskText}"`);
    
    taskInput.value = "";
    taskInput.focus();
};

const handleTaskInteraction = (event) => {
    const target = event.target;
    
    if (target.nodeName === "LI") {
        const text = target.textContent;
        target.remove();
        console.log(`Видалено завдання: "${text}"`);
    }
};

const handleCapturePhase = (event) => {
    console.log("Слухач у фазі захоплення (Capture Phase). Ціль:", event.target.nodeName);
};

addTaskButton.addEventListener("click", handleAddTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        handleAddTask();
    }
});

taskList.addEventListener("click", handleTaskInteraction);

taskList.addEventListener("click", handleCapturePhase, true);

const initDemoTask = () => {
    const demoTask = createTaskElement("Приклад завдання (натисніть, щоб видалити)");
    taskList.appendChild(demoTask);
};

initDemoTask();