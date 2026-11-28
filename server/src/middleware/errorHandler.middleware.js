import { StatusCodes } from "http-status-codes";
import { buildFailureResponse } from "../shared/utils/buildFailureResponse.js";


const ErrorHandler = (error, req, res, next)=>{
     const errMessage = err.message;
     const errName = err.name;
     const errStatus = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    //  console.log(errMessage, errName, errStatus)

    buildFailureResponse(res, errMessage, errStatus);
}


export default ErrorHandler