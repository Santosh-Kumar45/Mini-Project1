

const todoinput=document.getElementById('todo-input');
const addBtn=document.getElementById('add-btn');

const todoItemContainer=document.getElementById('todo-items-container');

addBtn.addEventListener('click',()=>{
   const value= todoinput.value;
   const li=document.createElement('li');
   li.innerText=value;

const delButton=document.createElement('button');
delButton.innerText='X';
delButton.addEventListener('click',()=>{
    li.remove();
});
li.appendChild(delButton);

   todoItemContainer.appendChild(li);
   todoinput.value='';
});