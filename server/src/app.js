import e from 'express'
import env from "./config/env.js"
import morgan from "morgan"
import securityMiddleware from './middleware/security.middleware.js'
import NotFound from './middleware/notFound.middleware.js'
import ErrorHandler from './middleware/errorHandler.middleware.js'
import authRouter from "./modules/public/auth/auth.route.js"
import googleOAuthMiddleware from './middleware/googleOAuth.middleware.js'

export default function createApp (){
    const app = e()

    if(env.NODE_ENV === 'development')
    app.use(morgan("dev"));

    securityMiddleware(app)
    googleOAuthMiddleware(app)
    



    app.get("/health", (req,res)=>{
        res.json({
            success:true,
            message : `Server is healthyy!!`,
            uptime: process.uptime
        })
    })

    app.use("/api/auth", authRouter);

    app.use(NotFound);
    app.use(ErrorHandler);


    return app;
}

