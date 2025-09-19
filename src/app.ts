import express from 'express';
import cors from 'cors';
import scanRoutes from './api/routes/scan.routes';
import { errorHandler } from './api/middlewares/errorHandler';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', scanRoutes);

// error handler
app.use(errorHandler);

export default app;
