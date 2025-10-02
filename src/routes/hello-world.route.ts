import { Router } from 'express';
import { getHelloWorld } from '../controllers';

const router = Router();

router.get('/', getHelloWorld);

export default router;
