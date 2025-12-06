import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  let todos = []
  const todoList = document.querySelector("#todoList")
  const todoInput = document.querySelector("#todoInput")
  const todosRemaining = document.querySelector("#todosRemaining")
  const todoSubmit = document.querySelector("#todoSubmit")

  todoSubmit.addEventListener("click", ()=>{
    if (todoInput.value.length > 0) {
      addTodo(todoInput.value)
      todoInput.value = ""
    }
  })
  todoInput.addEventListener("keydown", function(event){
    if (event.key === "Enter" && event.target.value.length > 0){
      addTodo(event.target.value)
      event.target.value = ""
    }
  })

  const displayTodos = () => {
    todoList.innerHTML = ''
    if (todos.length === 0){
      const noTodoContainer = document.createElement("div")
      const noTodoMessage = document.createElement("h3")
      noTodoMessage.textContent = "Please add a todo!"
      noTodoContainer.className = "py-3 px-5 border-top border-bottom"
      noTodoContainer.appendChild(noTodoMessage)
      todoList.appendChild(noTodoContainer)
    }
    todos.forEach((todo, index) => {
      const todoElement = document.createElement("div")
      const todoLabel = document.createElement("h3")
      const deleteTrigger = document.createElement("h2")
      todoLabel.textContent = todo
      todoLabel.addEventListener("click", ()=>{
        const editInput = document.createElement("input")
        editInput.type = "text"
        editInput.value = todoLabel.textContent
        editInput.className = "w-100"
        editInput.style.height = "4rem"
        editInput.style.fontSize = "2rem"
        todoLabel.replaceWith(editInput)
        editInput.addEventListener("keydown", (event) =>{
          if(event.key === "Enter" && event.target.value.length > 0){
            editTodo(event.target.value, index)
          }
        })
      })
      deleteTrigger.textContent = "X"
      deleteTrigger.style.color = "red"
      deleteTrigger.addEventListener("click", ()=>{
        deleteTodo(todo)
      })
      todoElement.className = "d-flex justify-content-between px-5 py-3 border-bottom"
      todoElement.appendChild(todoLabel)
      todoElement.appendChild(deleteTrigger)
      todoList.appendChild(todoElement)
    })
    remainingTodos()
    return todos
  }

  const deleteTodo = (todo) => {
    const updatedTodos = todos.filter(element => element != todo)
    todos = updatedTodos
    displayTodos()
    return todos
  }

  const addTodo = (todo) => {
    let prevTodos = [...todos]
    prevTodos.push(todo)
    todos = prevTodos
    displayTodos()
    return todos
  }

  const editTodo = (string, index) => {
    todos[index] = string
    displayTodos()
  }

  const remainingTodos = () => {
    todosRemaining.innerHTML = ""
    let amountOfTodos = todos.length
    const amountMessage = document.createElement('p')
    amountMessage.textContent = todos.length === 1 ? "1 todo remaining" : `${amountOfTodos} todos remaining`
    todosRemaining.appendChild(amountMessage)
  }

  remainingTodos()
  displayTodos()
};
