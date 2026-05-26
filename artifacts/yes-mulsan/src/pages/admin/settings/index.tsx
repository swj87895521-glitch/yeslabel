import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { companyInfo } from "@/data/company-info";

export default function AdminSettings() {
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "설정이 저장되었습니다." });
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          기본 설정
        </h1>
        <p className="mt-2 text-muted-foreground">
          웹사이트 하단과 회사소개에 표시되는 기본 회사 정보를 관리합니다.
        </p>
      </div>

      <form onSubmit={handleSave}>
        <Card className="mb-8 rounded-none border-border shadow-sm">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg">회사 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label>상호명</Label>
                <Input
                  defaultValue={companyInfo.companyName}
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>대표자명</Label>
                <Input
                  defaultValue={companyInfo.representativeName}
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>사업자등록번호</Label>
                <Input
                  defaultValue={companyInfo.businessRegistrationNumber}
                  placeholder="사업자등록번호 입력"
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>통신판매업신고번호</Label>
                <Input
                  defaultValue={companyInfo.mailOrderNumber}
                  placeholder="통신판매업신고번호 입력"
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>사업장 주소</Label>
                <Input
                  defaultValue={companyInfo.address}
                  className="rounded-none bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 rounded-none border-border shadow-sm">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <CardTitle className="text-lg">고객센터 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label>대표 연락처</Label>
                <Input
                  defaultValue={companyInfo.phone}
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>대표 이메일</Label>
                <Input
                  defaultValue={companyInfo.email}
                  className="rounded-none bg-background"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>운영 시간</Label>
                <Textarea
                  defaultValue={`${companyInfo.operatingHours.weekday}\n${companyInfo.operatingHours.lunch}\n${companyInfo.operatingHours.holiday}`}
                  className="min-h-[100px] rounded-none bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="h-12 rounded-none bg-primary px-8 text-primary-foreground"
          >
            설정 저장
          </Button>
        </div>
      </form>
    </div>
  );
}
