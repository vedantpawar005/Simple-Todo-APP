import { useState } from "react";
function App()
{   const [input,setInput]= useState("");
    const [task,setTask]=useState([]);
    function getInput(event)
    {
        setInput(event.target.value);
    }
    function addTask()
    {
        setTask([...task,input]);
        setInput("");
    }
    function Showtask()
    {
        return(
            <ul>
                {task.map((item,index)=>
                    
                        <li key={index}>{item}</li>
                    )}

            </ul>
        );
    }
    return(
        <>
        <h1>Simple Todo app</h1>
        <input placeholder="Enter a task" onChange={getInput} value={input}></input>
        <button onClick={addTask}>Add</button>
        <button onClick={()=>{setTask(task.slice(0,-1))}}>Delete</button><br/>
        <Showtask/>
        </>
    );
}
export default App;