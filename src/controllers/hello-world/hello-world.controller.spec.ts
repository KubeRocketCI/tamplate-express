import { Request, Response } from 'express';
import { getHelloWorld } from './hello-world.controller';

describe('Hello World Controller', () => {
  describe('GET /', () => {
    it('should return a message', () => {
      const req = {} as Request;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as unknown as Response;

      getHelloWorld(req, res);

      expect(res.json).toHaveBeenCalledWith({ message: 'Hello World!' });
    });
  });
});
