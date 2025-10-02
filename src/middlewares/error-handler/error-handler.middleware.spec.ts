import { Request, Response } from 'express';
import { AppError, errorHandler } from './error-handler.middleware';

describe('Error Handler', () => {
  it('should return a default error', () => {
    const err = {} as AppError
    const req = {} as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    const nextFn = jest.fn()

    errorHandler(err, req, res, nextFn);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Internal Server Error',
    });
  });

  it('should return a provided error', () => {
    const errorCode = 501
    const errorMessage = 'Test error message'
    const err = {
      status: errorCode,
      message: errorMessage
    } as AppError
    const req = {} as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    const nextFn = jest.fn()

    errorHandler(err, req, res, nextFn);

    expect(res.status).toHaveBeenCalledWith(errorCode);
    expect(res.json).toHaveBeenCalledWith({
      message: errorMessage,
    });
  });
});
