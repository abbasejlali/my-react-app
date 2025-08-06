import type { User } from "../types/user";
import axiosInstance from "../utils/axiosInstance";

export const fetchUsers = async (): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>("/users");
  return response.data;
};
