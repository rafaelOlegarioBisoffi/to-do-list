import { useState } from "react";
import ToDoList from "./components/ToDoList";

export default function App(){
  const [toDos,setToDos] = useState([])
  const [newTask, setNewTask] = useState("")
  const [dataDia, setDataDia] = useState("")
  const [hora, setHora] = useState("")
  const [visivel, setVisivel] = useState(true)

  const addTask = () =>{
    if(newTask.trim() === "") return
    const newToDo = {
      id: Date.now(),
      text: newTask,
      date: dataDia,
      time: hora
    }
    setToDos([...toDos, newToDo])
    setNewTask("")
  }

  const removeTask = (id) => {
    setToDos(toDos.filter((toDo) => toDo.id !== id))
  }

  return(
    <div>
      <h1>Minha ToDo List</h1>
      <div style={styles.container}>
        <input 
          type="date" 
          value={dataDia}
          onChange={(e)=>setDataDia(e.target.value)}
          style={styles.inputdh}
        />
        <input 
          type="time" 
          value={hora}
          onChange={(e)=>setHora(e.target.value)}
          style={styles.inputdh}
        />
        <input 
          type="text" 
          placeholder="Digite uma nova tarefa!" 
          value={newTask}
          onChange={(e)=>setNewTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.button}>Adicionar</button>
        <button onClick={() => setVisivel(!visivel)} style={styles.button}>Display</button>
        <div>
          {visivel && <ToDoList toDos={toDos} removeTask={removeTask}/>}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container:{
    maxWidth:'600px', 
    margin:'50px',
    textAlign:'center',
    fontFamily:'Arial, sans-serif'  
  },
  inputdh:{
    padding:'10px',
    width:'49%',
    marginRight:'5px',
    borderRadius:'10px'
  },
  input:{
    padding:'10px',
    width:'70%',
    marginRight:'5px'
  },
  button:{
    padding:'10px',
    cursor:'pointer'
  }
}
