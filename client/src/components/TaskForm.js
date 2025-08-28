import { Card, CardContent, CircularProgress, Grid, TextField, Typography } from "@mui/material";
import { useState  } from "react";
import { useNavigate } from "react-router-dom";
export default function TaskForm(){

    const [task, setTask] = useState({
        titulo:'',
        descripcion:'',
    })
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => { 
        setTask({...task , [e.target.name]:e.target.value});
    };
     const handleSubmit = async e =>{
        e.preventDefault();

        setLoading(true);

       const res = await fetch('http://localhost:4000/tasks',{
            method:'POST',
            body:JSON.stringify(task),
            headers:{'Content-Type': 'application/json'}
        })
        const data = await res.json()
        console.log(data);
        setLoading(false);
        navigate('/');
    }
  return (
    
    <Grid container alignItems= {"center"} justifyContent={"center"} direction={"column"}>
        <Grid item xs={3}>
            <Card sx={{mt:5}} style={{ backgroundColor: "#1e272e", padding: "1rem"}}>
                <Typography>Crear Tarea</Typography>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                    <TextField variant="filled" label='Escribe tu tarea' sx={{ display:'block', margin: '.5rem 0'}} name = "titulo" onChange={handleChange} InputLabelProps={{style:{color:'white'}}} inputProps={{style:{color:'white'}}}></TextField>
                    <TextField variant="filled" label='Descripccion' multiline rows={4} sx={{ display:'block', margin: '.5rem 0'}} name = "descripcion" onChange={handleChange} inputProps={{style:{color:'white'}}} InputLabelProps={{style:{color:'white'}}}></TextField>
                    <button variant='contained' color='primary' type="submit" disabled = {!task.titulo || !task.descripcion}>  
                        {loading ? (
                            <CircularProgress color="inherit" size={24}/>
                        ):(
                            "Create"
                        )} save </button>
                    </form>
                </CardContent>
            </Card>
        </Grid>
    </Grid>
  )
};
