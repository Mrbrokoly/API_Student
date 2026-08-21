import { pool } from '../config/database';

export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  created_at: Date;
}

export interface EtudiantInput {
  nom: string;
  prenom: string;
  email: string;
}

export const EtudiantModel = {
  async findAll(): Promise<Etudiant[]> {
    const { rows } = await pool.query<Etudiant>(
      'SELECT id, nom, prenom, email, created_at FROM etudiants ORDER BY id ASC'
    );
    return rows;
  },

  async findById(id: number): Promise<Etudiant | null> {
    const { rows } = await pool.query<Etudiant>(
      'SELECT id, nom, prenom, email, created_at FROM etudiants WHERE id = $1',
      [id]
    );
    return rows[0] ?? null;
  },

  async create(data: EtudiantInput): Promise<Etudiant> {
    const { rows } = await pool.query<Etudiant>(
      `INSERT INTO etudiants (nom, prenom, email)
       VALUES ($1, $2, $3)
       RETURNING id, nom, prenom, email, created_at`,
      [data.nom, data.prenom, data.email]
    );
    return rows[0];
  },

  /** Remplacement complet de la ressource (PUT) : tous les champs sont requis en amont. */
  async replace(id: number, data: EtudiantInput): Promise<Etudiant | null> {
    const { rows } = await pool.query<Etudiant>(
      `UPDATE etudiants
       SET nom = $1, prenom = $2, email = $3
       WHERE id = $4
       RETURNING id, nom, prenom, email, created_at`,
      [data.nom, data.prenom, data.email, id]
    );
    return rows[0] ?? null;
  },

  /** Mise à jour partielle (PATCH) : seuls les champs fournis sont modifiés. */
  async update(id: number, data: Partial<EtudiantInput>): Promise<Etudiant | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let index = 1;

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index += 1;
      }
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);
    const { rows } = await pool.query<Etudiant>(
      `UPDATE etudiants SET ${fields.join(', ')} WHERE id = $${index}
       RETURNING id, nom, prenom, email, created_at`,
      values
    );
    return rows[0] ?? null;
  },

  async remove(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM etudiants WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },
};
