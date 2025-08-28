import { useEffect , useState} from "react"
import {Button, Card, CardContent, Typography} from '@mui/material'
export default function TaskList(){

    const [tasks, setTask] = useState([]);
    const loadTask = async() => {
        const response = await fetch('http://localhost:4000/tasks')
        const data = await response.json()
        setTask(data)
    }

    const handleDelete = async (id)=> {
        console.log(id);
       const res = await fetch(`http://localhost:4000/tasks/${id}` , {method: "DELETE",})
      // const data = await res.json();
      const tarea = tasks.filter(task => task.id !== id);
      console.log(tarea);
      setTask(tasks.filter(task => task.id !== id));
       console.log(res);
    }

     useEffect(()=>{
        loadTask()

     },[])   

    

  return (
    <>
      <h1 style={{color:'white'}}>Lista de tareas</h1>
      { 
        tasks.map(task => (
            <Card style={{
                marginBottom: ".7rem",
                backgroundColor: "#1e272e"
            }}
            key={task.id}
            >
                <CardContent style={{
                    display: "flex",
                    justifyContent:"space-between",
                }}> 
                    <div style={{color: "white"}}>
                        <Typography>{task.titulo}</Typography>
                        <Typography>{task.descripcion}</Typography>
                    </div>
                    <div>
                        <Button
                        variant="contained"
                        color="inherit"
                        onClick={()=> console.log("Editando")}>
                            Editar
                        </Button>
                        <Button
                        variant="contained"
                        color="warning"
                        onClick={()=> handleDelete(task.id)}>
                            ELIMINAR
                        </Button>
                    </div>
                </CardContent>
            </Card>
        ))
      }
    </>
  )
};
