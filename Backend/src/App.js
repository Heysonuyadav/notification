import express from "express";
import cors from 'cors'
import notificationRouter from './routes/notification.route.js'

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin:"https://localhost:5173",
    credentials:true
}))

app.use('/api/notification',notificationRouter)

export default  app;
