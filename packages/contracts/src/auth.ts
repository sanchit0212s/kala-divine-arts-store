export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
}

export interface AdminProfile {
  id: string;
  email: string;
  name: string;
  role: "OWNER" | "MANAGER" | "SUPPORT";
}
