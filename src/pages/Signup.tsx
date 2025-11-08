import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signUp(email, password);
      toast.success("Account created successfully!");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-subtle px-4 py-12">
      <Card className="w-full max-w-md shadow-medium hover:shadow-hover transition-all duration-500 animate-scale-in rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-warm opacity-5" />
        
        <CardHeader className="space-y-3 pt-10 pb-6 relative">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-warm flex items-center justify-center shadow-glow mb-2">
            <span className="text-3xl font-display font-bold text-white">N</span>
          </div>
          <CardTitle className="text-4xl font-display font-bold text-center text-gradient">
            Create Account
          </CardTitle>
          <CardDescription className="text-center text-base">
            Start taking notes today
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pb-10 px-8 relative">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-xl border-2 focus-visible:ring-2 focus-visible:ring-primary/20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="h-12 rounded-xl border-2 focus-visible:ring-2 focus-visible:ring-primary/20"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-warm hover:opacity-90 hover:scale-[1.02] transition-all duration-300 shadow-medium hover:shadow-hover rounded-xl font-semibold text-base mt-6"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-primary hover:text-primary/80 font-semibold hover:underline transition-colors"
              >
                Sign in
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
