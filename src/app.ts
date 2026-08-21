import path from 'path';
import express, { Application } from 'express';
import routes from './routes';
import etudiantRoutes from './routes/etudiant.routes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Front-end statique très simple (public/index.html)
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api', routes);
app.use('/etudiants', etudiantRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
