import { Button } from "@/components/ui/button";
import { PlusCircle, LogOut, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";

export const Header = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-xl supports-[backdrop-filter]:bg-card/70 shadow-soft">
      <div className="container flex h-20 items-center justify-between px-6">
        <h1 
          className="text-3xl font-display font-bold text-gradient cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => navigate("/")}
        >
          Notes
        </h1>
        
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl hover:bg-secondary/80 transition-all duration-300 hover:scale-110"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
          
          <Button
            onClick={() => navigate("/new")}
            className="bg-gradient-warm hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-medium hover:shadow-hover rounded-xl font-medium px-6"
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            New Note
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={signOut}
            className="rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all duration-300 hover:scale-110"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
