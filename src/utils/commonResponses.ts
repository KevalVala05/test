import { Response } from 'express';

interface SuccessResponseParams<T = any> {
  res: Response;
  data?: T;
  message?: string;
  status?: number;
}

interface ErrorResponseParams {
  res: Response;
  status?: number;
  error?: Error;
  message?: string;
  isProcessIncomplete?: boolean;
}

const sendSuccessResponse = <T = any>({ res, data, message, status }: SuccessResponseParams<T>) => {
  res.status(status || 200).json({ message, data, status: status || 200 });
};

const sendErrorResponse = ({ res, status, error, message, isProcessIncomplete }: ErrorResponseParams) => {
  const response: any = {
    message: error?.message || message || 'Unknown Error',
    error,
    status: status || 500,
  };

  if (typeof isProcessIncomplete !== 'undefined') {
    response.isProcessIncomplete = isProcessIncomplete;
  }

  res.status(status || 500).json(response);
};

export { sendSuccessResponse, sendErrorResponse };
