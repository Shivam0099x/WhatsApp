import e from 'express'
import env from "./config/env.js"
import morgan from "morgan"

export default function createApp (){
    const app = e()

    if(env.NODE_ENV === 'development')
    app.use(morgan("dev"));

    app.get("/health", (req,res)=>{
        res.json({
            success:true,
            message : `Server is healthyy!!`,
            uptime: process.uptime
        })
    })


    return app;
}

