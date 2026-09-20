import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";

interface ProfileStatsProps {
  profileViews: number;
  upvotes: number;
  downvotes: number;
  reviewCount: number;
  inquiryCount: number;
}

export const ProfileStats = ({
  profileViews,
  upvotes,
  downvotes,
  reviewCount,
  inquiryCount,
}: ProfileStatsProps) => {
  const stats = [
    { label: "Views", value: profileViews, icon: <Eye className="h-4 w-4" /> },
    { label: "Upvotes", value: upvotes, icon: <ThumbsUp className="h-4 w-4" /> },
    { label: "Downvotes", value: downvotes, icon: <ThumbsDown className="h-4 w-4" /> },
    { label: "Reviews", value: reviewCount, icon: <MessageSquare className="h-4 w-4" /> },
    { label: "Inquiries", value: inquiryCount, icon: <MessageSquare className="h-4 w-4" /> },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Your Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="flex justify-center text-muted-foreground mb-1">
                {s.icon}
              </div>
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
