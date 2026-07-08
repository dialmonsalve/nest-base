export interface JWTPayload {
  id: string;
  permissions: string[];
  isActive: boolean;
  iat?: number;
  exp?: number;
}
