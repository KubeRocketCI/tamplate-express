import express from 'express';
import helloWorldRoutes from './routes/hello-world.route';
import { errorHandler } from './middlewares';

const app = express();

app.use(express.json());

// Routes
app.use('/api/hello', helloWorldRoutes);

// Global error handler example (should be after routes)
app.use(errorHandler);

export default app;
