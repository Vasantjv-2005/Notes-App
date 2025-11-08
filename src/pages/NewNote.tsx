import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const NewNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Please add some content to your note");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.from("notes").insert({
        title: title.trim() || null,
        content: content.trim(),
        user_id: user?.id,
      });

      if (error) throw error;
      
      toast.success("Note saved successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle animate-fade-in">
      <div className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur-xl shadow-soft">
        <div className="container flex items-center justify-between px-6 py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="hover:bg-secondary/80 rounded-xl transition-all duration-300 hover:-translate-x-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span className="font-medium">Back</span>
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-gradient-warm hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-medium hover:shadow-hover rounded-xl font-semibold px-8"
          >
            {saving ? "Saving..." : "Save Note"}
          </Button>
        </div>
      </div>

      <div className="container max-w-4xl px-6 py-12">
        <Input
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-6 text-4xl font-display font-bold border-none shadow-none focus-visible:ring-0 px-0 placeholder:text-muted-foreground/40"
        />
        <Textarea
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[calc(100vh-300px)] resize-none border-none shadow-none focus-visible:ring-0 px-0 text-lg leading-relaxed placeholder:text-muted-foreground/40"
        />
      </div>
    </div>
  );
};

export default NewNote;
