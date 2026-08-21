/**
 * Erreur applicative typée, portée par un code de statut HTTP.
 * Permet de centraliser la gestion des erreurs dans un seul middleware.
 */
export class ApiError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message = 'Requête invalide'): ApiError {
    return new ApiError(400, message);
  }

  static notFound(message = 'Ressource introuvable'): ApiError {
    return new ApiError(404, message);
  }

  static conflict(message = 'Conflit de données'): ApiError {
    return new ApiError(409, message);
  }
}
