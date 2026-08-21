import { Request, Response } from 'express';
import { EtudiantModel } from '../models/etudiant.model';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';

const parseId = (raw: string): number => {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    throw ApiError.badRequest('Identifiant invalide');
  }
  return id;
};

const validateInput = (body: unknown): { nom: string; prenom: string; email: string } => {
  const { nom, prenom, email } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof nom !== 'string' || !nom.trim() ||
    typeof prenom !== 'string' || !prenom.trim() ||
    typeof email !== 'string' || !email.trim()
  ) {
    throw ApiError.badRequest('nom, prenom et email sont requis');
  }
  return { nom: nom.trim(), prenom: prenom.trim(), email: email.trim() };
};

/** GET /etudiants → 200 */
export const listEtudiants = asyncHandler(async (_req: Request, res: Response) => {
  const etudiants = await EtudiantModel.findAll();
  res.status(200).json(etudiants);
});

/** GET /etudiants/:id → 200 */
export const getEtudiant = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const etudiant = await EtudiantModel.findById(id);
  if (!etudiant) {
    throw ApiError.notFound('Étudiant introuvable');
  }
  res.status(200).json(etudiant);
});

/** POST /etudiants → 201 */
export const createEtudiant = asyncHandler(async (req: Request, res: Response) => {
  const data = validateInput(req.body);
  const etudiant = await EtudiantModel.create(data);
  res.status(201).json(etudiant);
});

/** PUT /etudiants/:id → 200 (remplacement complet) */
export const replaceEtudiant = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const data = validateInput(req.body);
  const etudiant = await EtudiantModel.replace(id, data);
  if (!etudiant) {
    throw ApiError.notFound('Étudiant introuvable');
  }
  res.status(200).json(etudiant);
});

/** PATCH /etudiants/:id → 200 (mise à jour partielle) */
export const updateEtudiant = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const { nom, prenom, email } = (req.body ?? {}) as Record<string, unknown>;

  if (nom === undefined && prenom === undefined && email === undefined) {
    throw ApiError.badRequest('Au moins un champ (nom, prenom, email) est requis');
  }

  const partialData: Partial<{ nom: string; prenom: string; email: string }> = {};
  if (typeof nom === 'string') partialData.nom = nom.trim();
  if (typeof prenom === 'string') partialData.prenom = prenom.trim();
  if (typeof email === 'string') partialData.email = email.trim();

  const etudiant = await EtudiantModel.update(id, partialData);
  if (!etudiant) {
    throw ApiError.notFound('Étudiant introuvable');
  }
  res.status(200).json(etudiant);
});

/** DELETE /etudiants/:id → 204 */
export const deleteEtudiant = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const deleted = await EtudiantModel.remove(id);
  if (!deleted) {
    throw ApiError.notFound('Étudiant introuvable');
  }
  res.status(204).send();
});
