class Todo {
  constructor(task) {
    this.task = task
    this.completed = false
  }

  toggleComplete() {
    this.completed = !this.completed
  }
}

class TodoList {
  constructor() {
    this.todos = []

    // Bind DOM
    this.todoForm = document.getElementById('task-form')
    this.todoInput = this.todoForm.querySelector('input[name="task"]')
    this.todoListHtml = document.querySelector('.todo-list')

    // Bind event listeners
    this.todoForm.addEventListener('submit', (e) => this.addTodo(e))
  }

  addTodo(e) {
    e.preventDefault()
    const newTask = this.todoInput.value
    if (newTask.trim()) {
      const todo = new Todo(newTask)
      this.todos.push(todo)
      this.render()
      this.todoForm.reset()
      this.todoInput.focus()
    }
  }

  updateTodo(index) {
    if (this.todos[index]) {
      this.todos[index].toggleComplete()
      this.render()
    }
  }

  deleteTodo(index) {
    if (this.todos[index]) {
      this.todos.splice(index, 1) // removes one element by index
      this.render() // re-render the list
    }
  }

  render() {
    this.todoListHtml.innerHTML = "" // reset the list

    // Iterate over the list of todos
    this.todos.forEach((t, index) => {
      const li = document.createElement('li')
      li.classList.add("d-flex", "list-group-item", "justify-content-between", "align-items-center", `${t.completed ? "text-black-50" : "text-black"}`)
      li.textContent = t.task

      // Button wrapper
      const wrapper = document.createElement('div')

      // Update button
      const updateBtn = document.createElement('button')
      updateBtn.textContent = t.completed ? 'Mark Incomplete' : 'Mark Complete'
      updateBtn.classList.add("btn", `${t.completed ? 'btn-success' : 'btn-warning'}`)
      updateBtn.addEventListener('click', () => this.updateTodo(index))

      // Delete button
      const deleteBtn = document.createElement('button')
      deleteBtn.textContent = "Delete"
      deleteBtn.classList.add("btn", "btn-danger", "ms-1")
      deleteBtn.addEventListener('click', () => this.deleteTodo(index))
      
      // Append elements
      wrapper.appendChild(updateBtn)
      wrapper.appendChild(deleteBtn)
      li.appendChild(wrapper)
      this.todoListHtml.appendChild(li)
    })
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const newTodoList = new TodoList()
  console.log(newTodoList)
})
