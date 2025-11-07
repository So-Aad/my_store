export interface AdminUser {
  username: string;
  password: string; // In production, this should be hashed
}

export interface AdminAuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

