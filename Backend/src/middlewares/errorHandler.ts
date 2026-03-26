import { Request, Response, NextFunction } from 'express';

class AppError extends Error {
  public code: number;
  
  constructor(code: number, message: string) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('=== ERROR ===', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
    statusCode: res.statusCode
  });

  if (err instanceof AppError) {
    return res.status(err.code).json({
      success: false,
      error: { 
        code: err.code, 
        message: err.message 
      }
    });
  }

  // Production: don't leak stack traces
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      success: false,
      error: { 
        code: 500, 
        message: 'Internal Server Error' 
      }
    });
  }

  res.status(500).json({
    success: false,
    error: { 
      code: 500, 
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
};

