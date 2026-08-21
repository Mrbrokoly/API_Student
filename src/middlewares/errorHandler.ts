import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';

/**
 * Middleware centralisé de gestion des erreurs.
 * Toute erreur passée à next(err) — qu'elle vienne d'un controller,
 * d'un modèle, ou d'ailleurs — atterrit ici, un seul endroit unique
 * pour formatter les réponses d'erreur.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur' });
};

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({ message: 'Route introuvable' });
};
