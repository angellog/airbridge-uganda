import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

export type UserRole = "admin" | "moderator" | "user";

export const useUserRole = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user-role", user?.id],
    queryFn: async (): Promise<UserRole> => {
      if (!user) return "user";

      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);

      if (error || !data || data.length === 0) return "user";

      const roles = data.map((r) => r.role as UserRole);
      if (roles.includes("admin")) return "admin";
      if (roles.includes("moderator")) return "moderator";
      return "user";
    },
    enabled: !!user,
    staleTime: 1000 * 60 * 5,
  });
};
