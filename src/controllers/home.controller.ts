import { Request, Response } from 'express';

/**
 * GET /api/hello
 * Retourne un simple message de bienvenue.
 */
export const getHello = (_req: Request, res: Response): void => {
  res.status(200).json({ message: 'Hello world' });
};

/**
 * GET /health
 * Petite route utilitaire pour vérifier que le serveur répond.
 */
export const getHealth = (_req: Request, res: Response): void => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
};
