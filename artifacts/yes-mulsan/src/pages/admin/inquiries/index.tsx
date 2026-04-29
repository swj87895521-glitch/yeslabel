import { useState } from "react";
import { Link } from "wouter";
import { useListAdminInquiries } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

export default function Inquiries() {
  const [status, setStatus] = useState<string>("all");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  const { data: response, isLoading } = useListAdminInquiries({
    status: status !== "all" ? status : undefined,
    keyword: keyword || undefined,
    page,
    pageSize: 20
  });

  const inquiries = response?.data?.items || [];
  const total = response?.data?.pagination?.totalCount || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    // query refetches automatically due to hook dependencies
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "new": return <Badge className="bg-blue-500 hover:bg-blue-600 rounded-none">신규</Badge>;
      case "consulting_required": return <Badge className="bg-orange-500 hover:bg-orange-600 rounded-none">상담필요</Badge>;
      case "quote_sent": return <Badge className="bg-green-500 hover:bg-green-600 rounded-none">견적발송</Badge>;
      case "converted": return <Badge className="bg-primary hover:bg-primary rounded-none">계약성사</Badge>;
      default: return <Badge variant="outline" className="rounded-none bg-muted/50">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">견적문의 관리</h1>
        <p className="text-muted-foreground mt-2">고객의 견적 문의를 확인하고 처리 상태를 관리합니다.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-card p-4 border border-border shadow-sm">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <Select value={status} onValueChange={(val) => { setStatus(val); setPage(1); }}>
            <SelectTrigger className="w-[150px] rounded-none">
              <SelectValue placeholder="상태 필터" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 상태</SelectItem>
              <SelectItem value="new">신규</SelectItem>
              <SelectItem value="consulting_required">상담필요</SelectItem>
              <SelectItem value="quote_preparing">견적준비중</SelectItem>
              <SelectItem value="quote_sent">견적발송완료</SelectItem>
              <SelectItem value="waiting_response">고객응답대기</SelectItem>
              <SelectItem value="converted">계약성사</SelectItem>
              <SelectItem value="on_hold">보류</SelectItem>
              <SelectItem value="completed">종결</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <form onSubmit={handleSearch} className="flex w-full sm:w-auto max-w-sm">
          <Input 
            placeholder="회사명, 담당자명, 연락처..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="rounded-none rounded-l-md border-r-0"
          />
          <Button type="submit" variant="secondary" className="rounded-none rounded-r-md px-3">
            <Search className="w-4 h-4" />
          </Button>
        </form>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-none overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[120px]">접수번호</TableHead>
              <TableHead>회사/브랜드</TableHead>
              <TableHead>라벨 종류</TableHead>
              <TableHead>수량</TableHead>
              <TableHead className="w-[150px]">접수일</TableHead>
              <TableHead className="w-[120px]">상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10">데이터를 불러오는 중...</TableCell>
              </TableRow>
            ) : inquiries.length > 0 ? (
              inquiries.map((inquiry) => (
                <TableRow key={inquiry.id} className="cursor-pointer hover:bg-muted/30">
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    <Link href={`/admin/inquiries/${inquiry.id}`} className="hover:underline">
                      {inquiry.inquiryNumber}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link href={`/admin/inquiries/${inquiry.id}`} className="font-medium text-primary hover:text-secondary block">
                      {inquiry.companyName || "미기재"}
                      <span className="text-muted-foreground text-sm font-normal ml-2">
                        {inquiry.managerName}
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {inquiry.labelTypes?.join(", ")}
                  </TableCell>
                  <TableCell>{inquiry.quantityText}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(inquiry.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(inquiry.status)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  검색 결과가 없습니다.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {total > 0 && (
          <div className="p-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              총 {total}건
            </span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-none"
              >
                이전
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPage(p => p + 1)}
                disabled={inquiries.length < 20}
                className="rounded-none"
              >
                다음
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
