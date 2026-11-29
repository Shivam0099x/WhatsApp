import AuthService from "./auth.service.js";
import env from "../../../config/env.js"
import { app_config } from "../../../constant/app.constant.js";
import UnAuthorize from "../../../shared/error/unAuthorize.error.js"
import { buildSuccessResponse } from "../../../shared/utils/buildSuccessResponse.js";
import NotFound from "../../../shared/error/notFound.error.js";

export default class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async refreshAccessToken (req, res) {
    const { accessToken } = await this.authService.RefreshAccessToken(req.cookies.refreshToken);
    
    res.cookie("accessToken", accessToken, app_config().cookie.accessToken);

    return buildSuccessResponse(res);
  }

  async getMe(req, res) {

    return buildSuccessResponse(res, "User Verified",  req.user);
  }

  async GoogleCallback(req, res) {

    const { accessToken, refreshToken } = await this.authService.CreateUser(req.user);

    res.cookie("refreshToken", refreshToken, app_config().cookie.refreshToken);

    res.cookie("accessToken", accessToken, app_config().cookie.accessToken);

    res.redirect(env.REDIRECT_URL);
  }

}