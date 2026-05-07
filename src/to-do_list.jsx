import React, { useState } from 'react';

function Todolist() {

    const [tasks, settask] = useState([]);
    const [newtask, setnew] = useState("");
     
    function handleinputchange(event){
     setnew(event.target.value);
    }
    function addtask() {
     if(newtask.trim()!== ""){
        settask(t=>[...tasks,newtask]);
     setnew("");
     }
    }

    function deletetask(index) {
       const updated = tasks.filter((_,i) => i!== index);
       settask(updated);
    }

    function moveup(index) {
     if(index>0){
        const updated =[...tasks];
        [updated[index],updated[index-1]] = [updated[index-1],updated[index]];
        settask(updated);

     }
    }

    function movedown(index) {
if(index<tasks.length-1){
        const updated =[...tasks];
        [updated[index],updated[index+1]] = [updated[index+1],updated[index]];
        settask(updated);

     }
    }

    return (
        <div className="to-do">
            <h1>To-Do-LIST</h1>

            <div>
                <input type="text"
                placeholder="Enter a task..."
                value = {newtask}
                onChange={handleinputchange}/>
                <button
                className='add-button'
                onClick={addtask}>
                 Add
                </button>
            </div>
            <ol>
                {tasks.map((task,index) =>
                <li key = {index}>
                    <span className="text">{task}</span>
                    <button
                    className="delete-button"
                    onClick={() => deletetask(index)}>
                         Delete
                    </button>
                    <button
                    className="move"
                    onClick={() => moveup(index)}>
                         👆
                    </button>
                    <button
                    className="move"
                    onClick={() => movedown(index)}>
                         👇
                    </button>
                    </li>)}
            </ol>
        </div>
        
    );
}

export default Todolist;