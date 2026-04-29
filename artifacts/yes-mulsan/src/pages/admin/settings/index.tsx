import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function AdminSettings() {
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "설정이 저장되었습니다." });
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">기본 설정</h1>
        <p className="text-muted-foreground mt-2">홈페이지 하단(Footer) 및 회사소개에 표시되는 정보를 관리합니다.</p>
      </div>

      <form onSubmit={handleSave}>
        <Card className="rounded-none border-border shadow-sm mb-8">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg">회사 정보</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>상호명</Label>
                <Input defaultValue="예스물산" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2">
                <Label>대표자명</Label>
                <Input defaultValue="김대표" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2">
                <Label>사업자등록번호</Label>
                <Input defaultValue="123-45-67890" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2">
                <Label>통신판매업신고번호</Label>
                <Input defaultValue="2024-서울중구-0000" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>사업장 주소</Label>
                <Input defaultValue="서울특별시 중구 동호로 123 예스빌딩 1층" className="rounded-none bg-background" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-none border-border shadow-sm mb-8">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg">고객센터 정보</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>대표 연락처</Label>
                <Input defaultValue="02-1234-5678" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2">
                <Label>대표 이메일</Label>
                <Input defaultValue="contact@yesmulsan.com" className="rounded-none bg-background" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>운영 시간</Label>
                <Textarea 
                  defaultValue="평일 09:00 - 18:00\n점심 12:00 - 13:00\n주말 및 공휴일 휴무" 
                  className="rounded-none bg-background min-h-[100px]" 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" className="rounded-none h-12 px-8 bg-primary text-primary-foreground">
            설정 저장
          </Button>
        </div>
      </form>
    </div>
  );
}
