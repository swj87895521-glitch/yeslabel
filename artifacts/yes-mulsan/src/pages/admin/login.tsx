import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Hardcoded simple auth
    if (email === "admin@yesmulsan.com" && password === "admin1234") {
      localStorage.setItem("isAdminLoggedIn", "true");
      setLocation("/admin");
    } else {
      toast({
        variant: "destructive",
        title: "로그인 실패",
        description: "이메일 또는 비밀번호가 일치하지 않습니다.",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30">
      <div className="mb-8 text-center">
        <img
          src={yesMulsanLogo}
          alt="예스라벨"
          className="mx-auto mb-4 h-auto w-72 object-contain"
        />
        <p className="text-muted-foreground">관리자 시스템</p>
      </div>

      <Card className="w-[400px] border-border shadow-lg rounded-none">
        <CardHeader className="space-y-1 pb-6 border-b border-border/50">
          <CardTitle className="text-2xl text-center">로그인</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input 
                id="email" 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-none"
                placeholder="admin@yesmulsan.com"
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-none"
                placeholder="••••••••"
                required 
              />
            </div>
            <Button type="submit" className="w-full rounded-none h-12 bg-primary">
              로그인
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
