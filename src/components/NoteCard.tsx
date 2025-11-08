import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";

interface NoteCardProps {
  id: string;
  title: string | null;
  content: string;
  updatedAt: string;
}

const getPlainText = (html: string) => {
  const temp = document.createElement('div');
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || '';
};

export const NoteCard = ({ id, title, content, updatedAt }: NoteCardProps) => {
  const navigate = useNavigate();
  
  const plainContent = getPlainText(content);
  const preview = plainContent.substring(0, 100);
  const timeAgo = formatDistanceToNow(new Date(updatedAt), { addSuffix: true });

  return (
    <Card 
      className="cursor-pointer group overflow-hidden hover-lift card-premium animate-fade-in"
      onClick={() => navigate(`/edit/${id}`)}
    >
      <div className="absolute inset-0 bg-gradient-warm opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
      
      <CardHeader className="pb-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-xl line-clamp-2 group-hover:text-gradient transition-all duration-300 flex-1">
            {title || "Untitled Note"}
          </h3>
        </div>
        <p className="text-xs font-medium text-muted-foreground/80 uppercase tracking-wider">
          {timeAgo}
        </p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-4 group-hover:text-foreground/70 transition-colors duration-300">
          {preview}
          {plainContent.length > 100 && "..."}
        </p>
      </CardContent>
      
      <div className="h-1 w-full bg-gradient-warm scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </Card>
  );
};
