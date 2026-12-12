import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.js';
import { HttpError } from './utils/errors.js';

const app=express();
app.use(helmet()); app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'})); app.use(express.json({limit:'1mb'}));
app.get('/api/v1/health',(_req,res)=>res.json({success:true,data:{status:'ok'}}));
app.use('/api/v1/auth/login',rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false}));
app.use('/api/v1',routes);
app.use((_req,_res,next)=>next(new HttpError(404,'Route not found')));
app.use((err,_req,res,_next)=>{const status=err.status||500;if(status>=500)console.error(err);res.status(status).json({success:false,error:status>=500?'Internal server error':err.message});});
export default app;
