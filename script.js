const inputbox = document.getElementById("input-box"); 
const listcontainer = document.getElementById("list"); 

function addTask(){
    if(inputbox.value == ''){
        alert("Add a task first!!!!")
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        listcontainer.appendChild(li);
        let del = document.createElement("span");
        del.innerHTML= "\u00d7";
        li.appendChild(del);
    }
    inputbox.value= "";
    saveData();
}

listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("done");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}

function refresh(){
    listcontainer.innerHTML = localStorage.getItem("data");
}

refresh();