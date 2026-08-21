import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Enveloppe un handler async : toute erreur (rejet de promesse)
 * est automatiquement transmise à next(), donc au middleware
 * centralisé de gestion des erreurs.
 */
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };
