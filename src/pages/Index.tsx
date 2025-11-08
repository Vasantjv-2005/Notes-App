import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/Header";
import { NoteCard } from "@/components/NoteCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Note {
  id: string;
  title: string | null;
  content: string;
  updated_at: string;
}

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadNotes();
  }, [user]);

  const loadNotes = async () => {
    try {
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (error) {
      console.error("Error loading notes:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.toLowerCase();
    return (
      note.title?.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="container max-w-7xl px-6 py-12">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-5xl font-display font-bold mb-3 text-gradient">
            My Notes
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {notes.length} {notes.length === 1 ? "note" : "notes"} in your collection
          </p>
          
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search your notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 rounded-2xl border-2 bg-card shadow-soft hover:shadow-medium transition-all duration-300 text-base focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
            <p className="text-muted-foreground animate-pulse">Loading your notes...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-warm/10">
              <Search className="h-12 w-12 text-primary/40" />
            </div>
            <h3 className="text-2xl font-display font-semibold mb-3">
              {searchQuery ? "No matches found" : "Start your journey"}
            </h3>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              {searchQuery 
                ? "Try adjusting your search terms" 
                : "Create your first note and begin capturing your thoughts"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note, index) => (
              <div 
                key={note.id}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <NoteCard
                  id={note.id}
                  title={note.title}
                  content={note.content}
                  updatedAt={note.updated_at}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
