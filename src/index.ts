import express, {Request , Response} from 'express' ;

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/',(req: Request ,res:Response) =>{
    res.send('welcome to lab 3')
})
app.listen(PORT,()=>{
    console.log(`Sever is running at http://localhost:${PORT}`);
})

