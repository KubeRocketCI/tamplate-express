import { Request, Response } from 'express';
import { GetHelloWorldResponse } from '../../models';

export const getHelloWorld = (req: Request, res: Response<GetHelloWorldResponse>) => {
  res.status(200).json({ message: 'Hello World!' });
};
