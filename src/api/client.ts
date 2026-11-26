import axios, { isAxiosError } from "axios";
export { isAxiosError };
const PUBLIC = [
  "/auth/signin",
  "/auth/signup",
  "/auth/forgotPasswords",
  "/auth/verifyResetCode",
  "/auth/resetPassword",
];
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL?.trim() || "https://ecommerce.routemisr.com/api/v1",
  timeout: 20000,
});
const isPublic = (url?: string) => !!url && PUBLIC.some((path) => url.startsWith(path));
api.interceptors.request.use((config) => {
  if (!isPublic(config.url)) {
    const token = localStorage.getItem("freshcart_token");
    if (token) config.headers.token = token;
  }
  return config;
});
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (isAxiosError(error) && error.response?.status === 401 && !isPublic(error.config?.url)) {
      localStorage.removeItem("freshcart_token");
      localStorage.removeItem("freshcart_user");
      window.dispatchEvent(new Event("freshcart:session-expired"));
    }
    return Promise.reject(error);
  },
);
export function errorMessage(error: unknown) {
  if (isAxiosError(error))
    return error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message;
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
