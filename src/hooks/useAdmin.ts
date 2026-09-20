import { useUserRole } from "@/hooks/useUserRole";

export const useAdmin = () => {
  const { data: role, isLoading } = useUserRole();
  return {
    isAdmin: role === "admin",
    loading: isLoading,
  };
};
