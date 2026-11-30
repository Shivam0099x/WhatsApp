import jwt from "jsonwebtoken";
import env from "../config/env.js"
import UnAuthorize from "../shared/error/unAuthorize.error.js"

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    const payload = jwt.verify(token, env.ACCESS_TOKEN_SECRET);

    req.user= payload;

    next();
  } catch(err) {
    throw new UnAuthorize('Access token expired');
  }
}

export const authorizationMiddlware = (role) => {
  return (req, res, next)=>{
    if (role.inlcudes(req.user.role)){
      next();
    } else {
      throw new UnAuthorize('Invalid role');
    }
  }
}

