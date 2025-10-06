let todos = []
let editIndex = null

const input = document.getElementById('todoInput')
const btn = document.getElementById('addBtn')
const list = document.getElementById('todoList')

function render() {
  list.innerHTML = ''
  todos.forEach((todo, index) => {
    const li = document.createElement('li')
    li.textContent = todo.text
    if (todo.done) li.style.textDecoration = 'line-through'

    const doneBtn = document.createElement('button')
    doneBtn.textContent = 'Hoàn thành'
    doneBtn.onclick = () => toggleDone(index)

    const editBtn = document.createElement('button')
    editBtn.textContent = 'Sửa'
    editBtn.onclick = () => editTodo(index)

    const delBtn = document.createElement('button')
    delBtn.textContent = 'Xóa'
    delBtn.onclick = () => deleteTodo(index)

    li.append(doneBtn, editBtn, delBtn)
    list.appendChild(li)
  })
}

function addOrUpdate() {
  const text = input.value.trim()
  if (!text) return
  if (editIndex === null) {
    todos.push({ text, done: false })
  } else {
    todos[editIndex].text = text
    editIndex = null
    btn.textContent = 'Thêm'
  }
  input.value = ''
  render()
}

function editTodo(index) {
  input.value = todos[index].text
  editIndex = index
  btn.textContent = 'Cập nhật'
}

function deleteTodo(index) {
  todos.splice(index, 1)
  render()
}

function toggleDone(index) {
  todos[index].done = !todos[index].done
  render()
}

btn.onclick = addOrUpdate
