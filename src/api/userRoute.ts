import { instanse } from "./api";

export const getMe = async () => await instanse.get('/user/me');
export const register = async () => await instanse.get('/auth/register');
export const login = async () => await instanse.get('/auth/login');