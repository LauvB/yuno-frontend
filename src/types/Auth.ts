import type { User } from "./User";

export interface LoginResponse {
  token: string;
  userData: User;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
}
