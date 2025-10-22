//express servidor web
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRouter from './src/user.js';



dotenv.config();
const app = express();

app.use(express.json());
app.use('/api', userRouter);

const port = process.env.PORT || 9000;
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

//ruta basica
app.get("/", (req, res) => {
  res.send("Hola Mundo desde Express");
});

//conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI,{

})
.then(()=>console.log("Conectado a Mongo Atlas"))
.catch((error)=>console.log(error));


const router = express.Router();