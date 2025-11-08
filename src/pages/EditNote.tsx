import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RichTextEditor } from "@/components/RichTextEditor";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";

const EditNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showDrawing, setShowDrawing] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = async () => {
    try {
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      setTitle(data.title || "");
      setContent(data.content);
    } catch (error: any) {
      toast.error("Failed to load note");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!content.trim() || content === '<p></p>') {
      toast.error("Please add some content to your note");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from("notes")
        .update({
          title: title.trim() || null,
          content: content,
        })
        .eq("id", id);

      if (error) throw error;

      toast.success("Note updated successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDrawingSave = (imageData: string) => {
    setContent(content + `<img src="${imageData}" alt="Drawing" />`);
  };

  const handleDelete = async () => {
    try {
      const { error } = await supabase.from("notes").delete().eq("id", id);

      if (error) throw error;

      toast.success("Note deleted");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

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
          <div className="flex gap-3">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="destructive" 
                  size="sm"
                  className="rounded-xl hover:scale-105 transition-all duration-300"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-3xl">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-2xl font-display">Delete this note?</AlertDialogTitle>
                  <AlertDialogDescription className="text-base">
                    This action cannot be undone. This will permanently delete your note.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDelete}
                    className="bg-destructive hover:bg-destructive/90 rounded-xl"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button
              onClick={handleUpdate}
              disabled={saving}
              className="bg-gradient-warm hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-medium hover:shadow-hover rounded-xl font-semibold px-8"
            >
              {saving ? "Updating..." : "Update"}
            </Button>
          </div>
        </div>
      </div>

      <div className="container max-w-4xl px-6 py-12">
        <Input
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-6 text-4xl font-display font-bold border-none shadow-none focus-visible:ring-0 px-0 placeholder:text-muted-foreground/40"
        />
        <RichTextEditor
          content={content}
          onChange={setContent}
          onOpenDrawing={() => setShowDrawing(true)}
        />
      </div>

      <DrawingCanvas
        open={showDrawing}
        onClose={() => setShowDrawing(false)}
        onSave={handleDrawingSave}
      />
    </div>
  );
};

export default EditNote;
