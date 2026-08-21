import { Router } from 'express';
import {
  listEtudiants,
  getEtudiant,
  createEtudiant,
  replaceEtudiant,
  updateEtudiant,
  deleteEtudiant,
} from '../controllers/etudiant.controller';

const router = Router();

router.get('/', listEtudiants); // GET    /etudiants      -> 200
router.get('/:id', getEtudiant); // GET    /etudiants/:id  -> 200
router.post('/', createEtudiant); // POST   /etudiants      -> 201
router.put('/:id', replaceEtudiant); // PUT    /etudiants/:id  -> 200
router.patch('/:id', updateEtudiant); // PATCH  /etudiants/:id  -> 200
router.delete('/:id', deleteEtudiant); // DELETE /etudiants/:id  -> 204

export default router;
