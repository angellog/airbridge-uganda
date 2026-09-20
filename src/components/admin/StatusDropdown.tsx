import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type LeadStatus, type LeadType, statusMap } from "@/hooks/useLeads";
import { getNextStatuses } from "@/hooks/useLeadMutations";

interface StatusDropdownProps {
  leadType: LeadType;
  currentStatus: LeadStatus;
  onStatusChange: (newStatus: LeadStatus) => void;
  disabled?: boolean;
}

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  new: "default",
  contacted: "secondary",
  quoted: "outline",
  won: "default",
  lost: "destructive",
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
  sold: "default",
};

export const StatusDropdown = ({
  leadType,
  currentStatus,
  onStatusChange,
  disabled,
}: StatusDropdownProps) => {
  const nextStatuses = getNextStatuses(currentStatus);

  const allowedStatuses = statusMap[leadType]
    ? [...statusMap[leadType]]
    : [currentStatus];

  if (disabled) {
    return (
      <Badge variant={statusVariant[currentStatus] || "secondary"}>
        {currentStatus}
      </Badge>
    );
  }

  return (
    <Select
      value={currentStatus}
      onValueChange={(v) => onStatusChange(v as LeadStatus)}
    >
      <SelectTrigger className="w-[140px] h-8">
        <SelectValue>
          <Badge variant={statusVariant[currentStatus] || "secondary"} className="text-xs">
            {currentStatus}
          </Badge>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {allowedStatuses.map((s) => (
          <SelectItem key={s} value={s}>
            <span className="flex items-center gap-2">
              <Badge variant={statusVariant[s] || "secondary"} className="text-xs">
                {s}
              </Badge>
              {nextStatuses.includes(s) && (
                <span className="text-xs text-muted-foreground">→ next</span>
              )}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export { statusVariant };
