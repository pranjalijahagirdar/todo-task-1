const cl=console.log;

const todoForm = document.getElementById("todoForm")
const todoInput = document.getElementById("todoInput")
const todoList = document.getElementById("todoList")
const addbtn = document.getElementById("addbtn")
const updatebtn = document.getElementById("updatebtn")

let todoArr = [
    {
        todoItem:"DSA",
        id:"115"
    },
    {
        todoItem:"CSS",
        id:"116"
    },
    {
        todoItem:"Angular",
        id:"117"
    },
    {
        todoItem:"Express",
        id:"118"
    },
    {
        todoItem:"HTML",
        id:"119"
    }
];

//create

function ontodoadd(eve){
    eve.preventDefault()
    let todoObj={
        todoItem:todoInput.value,
        id:Date.now().toString()
    }
    todoArr.push(todoObj)
    todoForm.reset()
    cl(todoObj.todoItem)
    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    li.setAttribute('id', todoObj.id)
    li.innerHTML =`<strong>${todoObj.todoItem}</strong>
                                <div>
                                    <i onClick="edittodo(this)"  class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                    <i onClick="deletetodo(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                </div>`
    todoList.append(li)
}

//read 

function oncreatetodoList(arr){
    let result = "";
arr.forEach((ele)=>{
    result +=` <li class="list-group-item d-flex justify-content-between align-items-center" id=${ele.id}>
                                <strong>${ele.todoItem}</strong>
                                <div>
                                    <i onClick="edittodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                    <i onClick="deletetodo(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                </div>
                            </li>`
})
todoList.innerHTML = result;
}
oncreatetodoList(todoArr)

//delete 

function deletetodo(ele){
    let removeId = ele.closest('li').id
    let getconfirmation = confirm(`Are you sure, you want to remove id ${removeId}`)
    if(getconfirmation){
        let getIndex = todoArr.findIndex(t=>t.id === removeId);
        todoArr.splice(getIndex, 1)
        ele.closest('li').remove()
    }
}

//edit

function edittodo(ele) {
    let editId = ele.closest("li").id;
    let editObj = todoArr.find( t => t.id === editId);
    todoInput.value = editObj.todoItem;
    updatebtn.setAttribute("editId", editId);
    addbtn.classList.add("d-none");
    updatebtn.classList.remove("d-none");
}

//update 

function updatetodo() {
    let updateId = this.getAttribute("editId");
    this.removeAttribute("editId");
    let updateObj={
        todoItem:todoInput.value,
        id:updateId
    }
    let getInd = todoArr.findIndex(t => t.id === updateId);
    todoArr[getInd] = updateObj
    cl(todoArr[getInd] = updateObj.todoItem)
    document.getElementById(updateId).querySelector('strong').innerHTML = updateObj.todoItem
    todoForm.reset();
    addbtn.classList.remove("d-none");
    updatebtn.classList.add("d-none");
}


todoForm.addEventListener("submit", ontodoadd)
updatebtn.addEventListener("click", updatetodo)
