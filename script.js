let tasks=[]
let times=[]
let statusArr=[]
function display(){
    let trs="";
    for(let ind in tasks){
        trs+=`
        <tr>
            <td>${tasks[ind]}</td>
            <td>${times[ind]}</td>
            <td>${statusArr[ind]}</td>
             <td>
                    <button class="delete" onclick="deleteTask(${ind});">delete</button>
                </td>
                <td>
                    <button class="edit" onclick="editTask(${ind});" >edit</button>
                </td>

        </tr>
        `;
    }
   let refElem= document.getElementById("ref");
   refElem.innerHTML=`
        <table border="1" width="100%">
            <tr>
                <th>Task</th>
                <th>Time</th>
                <th>Status</th>
                <th></th>
                <th></th>
            </tr>
            ${trs}
        </table>
   `;
}
function deleteTask(index) {
    let rev = confirm("Do you want to delete??");// confirmation from user 
    if (rev == false) {
        return;
    }
    tasks.splice(index, 1);
    times.splice(index,1);
    statusArr.splice(index,1);
    display();
    alert("Deleted Successfully!!!");
}
function addTask(e) {
    e.preventDefault();// to prevent refresh
    let allForms = document.forms;// to get all forms
    let myFormElem = allForms.myForm; // to get my form (name)
    let textBoxElem = myFormElem.task;// to get textBox (name=task)
    let task = textBoxElem.value;
    let timeBoxElem=myFormElem.time;
    let time = timeBoxElem.value;
    let selected = "";

    for (let r of myFormElem.status) {
        if (r.checked) selected = r.value;
    }
    if (!selected) {
        alert("Select status");
        return;
    }
    tasks.push(task);
    times.push(time);
    statusArr.push(selected);

    display();
    myFormElem.reset();
    alert("Task Added!!!");
}
function editTask(ind) {
    let enteredTask = prompt("Edit Task: " ,tasks[ind]);
    let enteredTime= prompt("Edit Time: ", times[ind]);
    let enteredstatus = prompt("Edit status: ", statusArr[ind]);
    // take input from user
    if (enteredTask == null || enteredTime == null || enteredstatus == null) {
        return;
    }
    tasks[ind] = enteredTask;
    times[ind]=enteredTime;
    statusArr[ind] = enteredstatus;

    display();
}


