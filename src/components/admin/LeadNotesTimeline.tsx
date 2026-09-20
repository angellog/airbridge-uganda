import { formatDistanceToNow } from "date-fns";
import type { LeadNote } from "@/hooks/useLeadDetail";

interface LeadNotesTimelineProps {
  notes: LeadNote[];
  loading?: boolean;
}

export const LeadNotesTimeline = ({ notes, loading }: LeadNotesTimelineProps) => {
  if (loading) {
    return <p className="text-sm text-muted-foreground animate-pulse">Loading notes...</p>;
  }

  if (!notes || notes.length === 0) {
    return <p className="text-sm text-muted-foreground">No notes yet</p>;
  }

  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <div key={note.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="h-2 w-2 rounded-full bg-primary mt-2" />
            <div className="w-px flex-1 bg-border" />
          </div>
          <div className="flex-1 pb-3">
            <p className="text-sm">{note.note}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatDistanceToNow(new Date(note.created_at), { addSuffix: true })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
