import { Request, Response, NextFunction } from "express";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { QueryFailedError } from "typeorm";
import Joi from "joi";

interface ApiError {
    statusCode?: number;
    message?: string;
}

export const errorHandler = (err: ApiError | Error, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "Internal Server Error";

    if (err instanceof Joi.ValidationError) {
        statusCode = 400;
        message = err.details.map((d) => d.message).join(", ");
    }

    /* JWT Errors */
    else if (err instanceof TokenExpiredError) {
        statusCode = 401;
        message = "Access token expired";
    } else if (err instanceof JsonWebTokenError) {
        statusCode = 401;
        message = "Invalid token";
    }

    /* TypeORM Database Errors */
    else if (err instanceof QueryFailedError) {
        statusCode = 400;
        message = "Database query failed";
    }

    /* Custom API Errors */
    else if ((err as ApiError).statusCode) {
        statusCode = (err as ApiError).statusCode!;
        message = (err as ApiError).message!;
    }

    /* Default Error */
    else if (err.message) {
        message = err.message;
    }

    return res.status(statusCode).json({ success: false, message, });
};
