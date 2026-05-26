import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { companyInfo } from "@/data/company-info";
import { useToast } from "@/hooks/use-toast";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    if (email === companyInfo.email && password === "admin1234") {
      localStorage.setItem("isAdminLoggedIn", "true");
      setLocation("/admin");
      return;
    }

    toast({
      variant: "destructive",
      title: "로그인 실패",
      description: "이메일 또는 비밀번호가 일치하지 않습니다.",
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4">
      <div className="mb-8 text-center">
        <img
          src={yesMulsanLogo}
          alt="예스라벨"
          className="mx-auto mb-4 h-auto w-72 object-contain"
        />
        <p className="text-muted-foreground">관리자 시스템</p>
      </div>

      <Card className="w-full max-w-[400px] rounded-none border-border shadow-lg">
        <CardHeader className="space-y-1 border-b border-border/50 pb-6">
          <CardTitle className="text-center text-2xl">로그인</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-none"
                placeholder={companyInfo.email}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-none"
                placeholder="비밀번호를 입력하세요"
                required
              />
            </div>
            <Button type="submit" className="h-12 w-full rounded-none bg-primary">
              로그인
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
