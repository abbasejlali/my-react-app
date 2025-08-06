// src/hooks/useUsers.ts
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/users";
import type { User } from "../types/user";

const useUsers = () => {
  return useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });
};

export default useUsers;
