import { api } from "./client";
import type { AuthPayload } from "../types/store";
export const signin = (body: { email: string; password: string }) =>
  api.post<AuthPayload>("/auth/signin", body);
export const signup = (body: {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}) => api.post<AuthPayload>("/auth/signup", body);
export const forgotPassword = (email: string) => api.post("/auth/forgotPasswords", { email });
export const verifyResetCode = (resetCode: string) =>
  api.post("/auth/verifyResetCode", { resetCode });
export const resetPassword = (body: { email: string; newPassword: string; resetToken?: string }) =>
  api.put("/auth/resetPassword", body);
export const changePassword = (body: {
  currentPassword: string;
  password: string;
  rePassword: string;
}) => api.put("/users/changeMyPassword", body);
export const verifyToken = () => api.get("/auth/verifyToken");
