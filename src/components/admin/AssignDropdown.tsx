import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface AssignDropdownProps {
  value: string | null;
  onChange: (userId: string | null) => void;
  disabled?: boolean;
}

interface AdminUser {
  id: string;
  email: string;
  role: string;
}

export const AssignDropdown = ({ value, onChange, disabled }: AssignDropdownProps) => {
  const { data: users } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async (): Promise<AdminUser[]> => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("user_id, role, auth.users!user_roles_user_id_fkey(email)")
        .in("role", ["admin", "moderator"]);

      if (error) return [];
      return (data || []).map((d: Record<string, unknown>) => ({
        id: d.user_id as string,
        email: ((d as Record<string, unknown>).auth_users as Record<string, string>)?.email || "Unknown",
        role: d.role as string,
      }));
    },
    staleTime: 1000 * 60 * 10,
  });

  return (
    <Select
      value={value || "unassigned"}
      onValueChange={(v) => onChange(v === "unassigned" ? null : v)}
      disabled={disabled}
    >
      <SelectTrigger className="w-[160px] h-8">
        <SelectValue placeholder="Unassigned" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="unassigned">Unassigned</SelectItem>
        {users?.map((u) => (
          <SelectItem key={u.id} value={u.id}>
            {u.email} ({u.role})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
