import React,{useState} from 'react'

function ToDoList() {
    const [tasks , setTasks] = useState([]);
    const [newTask , setNewTaks] = useState("");

    function handleInputChange(event){
        setNewTaks(event.target.value);
    }
    function addTask(){
        if(newTask.trim() !==""){
            setTasks(t=>[...t , newTask]);
            setNewTaks("");
        }
    }
    function DeleteTask(index){
        const updatedTasks = tasks.filter((_, i)=> i !== index);
        setTasks(updatedTasks);
    }
    function MoveUpTask(index){

        if(index>0){
            const updateTasks = [...tasks];
            [updateTasks[index],updateTasks[index-1]]=[updateTasks[index-1],updateTasks[index]];
            setTasks(updateTasks);
        }
        

    }
    function MoveDownTask(index){
        if(index<tasks.length-1){
            const updateTasks = [...tasks];
            [updateTasks[index],updateTasks[index+1]]=[updateTasks[index+1],updateTasks[index]];
            setTasks(updateTasks);
        }
    }



  return (
    <div className='to-do-list'>
        <h1>To-Do-List</h1>
        <div>
            <input type="text" placeholder='Enter a Task...'
            value={newTask} 
            onChange={handleInputChange}/>
            <button className='add-button' onClick={addTask}>Add</button>
        </div>
        <ol>
            {tasks.map((task,index)=>
            <li key={index}>
                <span className='text'>{task}</span>
                <button
                 className='delete-button'
                 onClick={()=>DeleteTask(index)}>Delete</button>
                 <button
                 className='move-up-button'
                 onClick={()=>MoveUpTask(index)}>☝</button>
                 <button
                 className='move-down-button'
                 onClick={()=>MoveDownTask(index)}>👇</button>
            </li>
        )}
        </ol>

    </div>
    
  );
}
export default ToDoList;
