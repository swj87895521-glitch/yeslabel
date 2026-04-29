import { useState } from "react";
import { useParams, Link } from "wouter";
import { useGetAdminInquiry, useUpdateAdminInquiry, getGetAdminInquiryQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save, Download } from "lucide-react";

export default function InquiryDetail() {
  const params = useParams();
  const id = params.id || "";
  const { toast } = useToast();
  
  const { data: resp, isLoading, refetch } = useGetAdminInquiry(id, { 
    query: { enabled: !!id, queryKey: getGetAdminInquiryQueryKey(id) } 
  });
  const inquiry = resp?.data;
  const updateInquiry = useUpdateAdminInquiry();

  const [status, setStatus] = useState<string>("");
  const [adminMemo, setAdminMemo] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);

  // Sync state when data loads
  if (inquiry && !status && !isEditing) {
    setStatus(inquiry.status);
    setAdminMemo(inquiry.adminMemo || "");
  }

  const handleSave = () => {
    updateInquiry.mutate(
      { id, data: { status, adminMemo } },
      {
        onSuccess: () => {
          toast({ title: "변경사항이 저장되었습니다." });
          setIsEditing(false);
          refetch();
        },
        onError: () => {
          toast({ title: "저장 중 오류가 발생했습니다.", variant: "destructive" });
        }
      }
    );
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!inquiry) return <div className="p-8 text-center">Inquiry not found</div>;

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/inquiries">
          <Button variant="ghost" size="icon" className="rounded-none">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-primary">문의 상세 정보</h1>
            <Badge variant="outline" className="font-mono bg-muted/50 rounded-none">{inquiry.inquiryNumber}</Badge>
          </div>
          <p className="text-muted-foreground text-sm mt-1">접수일시: {new Date(inquiry.createdAt).toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-none border-border shadow-sm">
            <CardHeader className="border-b border-border/50 bg-muted/20">
              <CardTitle className="text-lg">제작 정보</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm">
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground mb-1">라벨 종류</dt>
                  <dd className="font-medium text-base">{inquiry.labelTypes?.join(", ")}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground mb-1">적용 제품</dt>
                  <dd className="font-medium">{inquiry.productTypes?.join(", ")}</dd>
                </div>
                
                <div className="border-t border-border/50 sm:col-span-2 pt-4 mt-2"></div>
                
                <div>
                  <dt className="text-muted-foreground mb-1">예상 수량</dt>
                  <dd className="font-medium">{inquiry.quantityText}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1">예상 사이즈</dt>
                  <dd className="font-medium">{inquiry.sizeText || "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1">소재</dt>
                  <dd className="font-medium">{inquiry.material || "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1">컬러 수</dt>
                  <dd className="font-medium">{inquiry.colorCount || "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1">접지 방식</dt>
                  <dd className="font-medium">{inquiry.foldingMethod || "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1">희망 납기일</dt>
                  <dd className="font-medium">{inquiry.dueDate || "-"}</dd>
                </div>
              </dl>

              {inquiry.message && (
                <div className="mt-8 bg-muted/30 p-4 border border-border/50">
                  <dt className="text-muted-foreground text-sm mb-2 font-bold">기타 문의사항</dt>
                  <dd className="whitespace-pre-wrap">{inquiry.message}</dd>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-none border-border shadow-sm">
            <CardHeader className="border-b border-border/50 bg-muted/20">
              <CardTitle className="text-lg">첨부 파일</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-4">
                <span className="text-sm text-muted-foreground mr-2">고객 입력 상태:</span>
                <span className="font-medium">
                  {inquiry.designFileStatus === "has_file" ? "파일 보유" : 
                   inquiry.designFileStatus === "need_consulting" ? "디자인 상담 필요" : "추후 전달"}
                </span>
              </div>
              
              {inquiry.files && inquiry.files.length > 0 ? (
                <ul className="space-y-2">
                  {inquiry.files.map((file: any, i: number) => (
                    <li key={i} className="flex items-center justify-between p-3 border border-border bg-background">
                      <span className="text-sm font-medium">{file.fileName}</span>
                      <Button variant="ghost" size="sm" className="h-8">
                        <Download className="w-4 h-4 mr-2" /> 다운로드
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center p-6 border border-dashed border-border text-muted-foreground text-sm">
                  첨부된 파일이 없습니다.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          {/* Status & Memo Control */}
          <Card className="rounded-none border-secondary shadow-sm bg-secondary/5">
            <CardHeader className="border-b border-secondary/20 bg-secondary/10 flex flex-row items-center justify-between py-4">
              <CardTitle className="text-lg text-secondary-foreground">관리 및 처리</CardTitle>
              {!isEditing && (
                <Button variant="outline" size="sm" className="h-8 rounded-none border-secondary/50 text-secondary-foreground" onClick={() => setIsEditing(true)}>
                  수정
                </Button>
              )}
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">진행 상태</label>
                {isEditing ? (
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="rounded-none border-border bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">신규 (New)</SelectItem>
                      <SelectItem value="consulting_required">상담필요 (Consulting Required)</SelectItem>
                      <SelectItem value="quote_preparing">견적준비중 (Quote Preparing)</SelectItem>
                      <SelectItem value="quote_sent">견적발송완료 (Quote Sent)</SelectItem>
                      <SelectItem value="waiting_response">고객응답대기 (Waiting Response)</SelectItem>
                      <SelectItem value="converted">계약성사 (Converted)</SelectItem>
                      <SelectItem value="on_hold">보류 (On Hold)</SelectItem>
                      <SelectItem value="completed">종결 (Completed)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="font-medium p-2 border border-border bg-background">
                    {inquiry.status}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">관리자 메모 (내부용)</label>
                {isEditing ? (
                  <Textarea 
                    value={adminMemo} 
                    onChange={(e) => setAdminMemo(e.target.value)} 
                    placeholder="고객과의 상담 내용이나 메모를 기록하세요."
                    className="min-h-[150px] rounded-none bg-background"
                  />
                ) : (
                  <div className="min-h-[100px] p-3 border border-border bg-background text-sm whitespace-pre-wrap">
                    {inquiry.adminMemo || <span className="text-muted-foreground italic">메모 없음</span>}
                  </div>
                )}
              </div>

              {isEditing && (
                <div className="pt-2 flex gap-2">
                  <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1 rounded-none">취소</Button>
                  <Button onClick={handleSave} className="flex-1 rounded-none bg-secondary text-secondary-foreground hover:bg-secondary/90" disabled={updateInquiry.isPending}>
                    <Save className="w-4 h-4 mr-2" /> 저장
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customer Info */}
          <Card className="rounded-none border-border shadow-sm">
            <CardHeader className="border-b border-border/50 bg-muted/20 py-4">
              <CardTitle className="text-lg">고객 정보</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-muted-foreground mb-1 text-xs">회사/브랜드명</dt>
                  <dd className="font-bold text-base text-primary">{inquiry.companyName}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1 text-xs">담당자명</dt>
                  <dd className="font-medium">{inquiry.managerName}</dd>
                </div>
                <div className="pt-2">
                  <dt className="text-muted-foreground mb-1 text-xs">연락처</dt>
                  <dd className="font-mono text-primary bg-muted p-2">{inquiry.phone}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1 text-xs">이메일</dt>
                  <dd className="font-mono text-primary bg-muted p-2">{inquiry.email}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
