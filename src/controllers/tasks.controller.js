// controlador del CRUD de tareas

const pool = require('../db');

// R read Todas las tareas
const getAllTasks =  async(req, res) => {
      const result = await pool.query ('SELECT * FROM task');
    res.json(result.rows);
};

// R read una tarea
const getTask =  async(req, res) => {
    const param = req.params.id;
    try{
    const result = await pool.query ('SELECT * FROM task WHERE id = $1',[param]);
    
    if(result.rows.length === 0)
        {
            return res.status(404).json({message:"Tarea no encontrada",});
        }
   
        res.json(result.rows);
    }
    
    catch (error)
    { 
        res.json(error.message);
    }
};

//C crear una tarea
const createTask =  async(req, res) => {
   const {titulo , descripcion } =  req.body;
    try {
        const result = await pool.query ('INSERT INTO task (titulo, descripcion) VALUES ($1,$2) RETURNING *', [titulo , descripcion]);
         res.json(result.rows[0])
        } 
    catch(error){
   
        console.log(error.message);
        res.json(error.message);
    }
   
};
// D eliminar una tarea
const deleteTask =  async(req, res) => {
    const param = req.params.id;
    try{
    const result = await pool.query ('delete FROM task WHERE id = $1 RETURNING *',[param]);
    
    if(result.rowCount === 0)
        {
            return res.status(404).json({message:"NO ENCONTRE TAREA PARA ELIMINAR",});
        }
   
        return res.status(204);
    }
    
    catch (error)
    { 
        res.json(error.message);
    }
};

//U actualizar una tarea
const updateTask =  async(req, res) => {
    const param = req.params.id;
    const {titulo , descripcion } =  req.body;
    try{
    const result = await pool.query ('UPDATE task set titulo = $1 , descripcion = $2 WHERE id = $3 RETURNING *',[titulo,descripcion,param]);
    
    if(result.rowCount === 0)
        {
            return res.status(404).json({message:"NO ENCONTRE TAREA PARA actualizar",});
        }
   
        return res.json(result.rows[0]);
    }
    
    catch (error)
    { 
        res.json(error.message);
    }
};


module.exports = { getAllTasks , createTask , deleteTask ,getTask  , updateTask};