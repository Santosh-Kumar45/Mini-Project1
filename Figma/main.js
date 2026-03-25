
const container=document.querySelector('.container1');
const box=document.querySelector('.box');


container.addEventListener('mouseenter',()=>{
   container.style.border="3px solid skyblue";
},1);

container.addEventListener('mouseout',()=>{
    container.style.border="none";
});


box.addEventListener('mouseenter',()=>{
    box.style.border="3px solid skyblue";
});

box.addEventListener('mouseout',()=>{
    box.style.border="none";
});



const checkBoxList=document.querySelector('checkbox');
checkBoxList.forEach((checkbox)=>{
    checkbox.addEventListener('click',(e)=>{
        console.log("hey");
    })
})