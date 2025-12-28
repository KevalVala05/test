import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import catchAsync from "../utils/catchAsync";
import { sendSuccessResponse } from "../utils/commonResponses";

/**
 * Register user
 */
export const register = catchAsync(async (req: Request, res: Response) => {
    await authService.register(req.body);
    sendSuccessResponse({ res, message: "User registered successfully. Please verify your email.", status: 201});
  }
);

/**
 * Login user
 */
export const login = catchAsync(async (req: Request, res: Response) => {
    const tokens = await authService.login(req.body);
    sendSuccessResponse({ res, data: tokens, message: "Login successful" });
  }
);
