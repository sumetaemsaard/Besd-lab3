import express, {Request , Response , NextFunction} from 'express' ;
import { requestLogger } from './middleware/logger.middleware';
import { globalErrorHander } from './middleware/error.middleware';
import { appError } from './types/item.types';



const app = express();
const PORT = process.env.PORT || 3000;

// Static file
app.use('/public', express.static('public'));

// middleware
app.use(requestLogger);

app.get('/api',(req: Request ,res:Response ,next: NextFunction) =>{
    console.log('1');
    // res.send('1')
    next();
})
app.get('/api',(req: Request ,res:Response) =>{
    res.send('2')
})
app.get('/',(req: Request ,res:Response) =>{
    res.send('welcome to lab 3')
})
//404 route fallback
app.use((req:Request,_res : Response,next: NextFunction)=>{
    next(new appError(`route not found: ${req.method} ${req.originalUrl}`,404));
});
app.use(globalErrorHander);
app.listen(PORT,()=>{
    console.log(`Sever is running at http://localhost:${PORT}`);
})
