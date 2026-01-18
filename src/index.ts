import express, { request, response } from 'express'
import 'dotenv/config';
import { getQoute} from './controllers/advice.controller';
const app=express()
const port=3000

app.use('/quotes',getQoute)

app.listen(port,()=>{
    console.log("server is awake")
})