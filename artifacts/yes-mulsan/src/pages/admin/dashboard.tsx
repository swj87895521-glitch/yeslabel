import { useGetAdminDashboard } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Clock, FileText, ImageIcon } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: resp, isLoading } = useGetAdminDashboard();
  const dashboard = resp?.data;

  if (isLoading) {
    return <div>Loading dashboard...</div>;
  }

  const statCards = [
    { title: "오늘 신규 문의", value: dashboard?.todayInquiryCount || 0, icon: <MessageSquare className="w-6 h-6 text-blue-500" /> },
    { title: "견적 대기", value: dashboard?.quoteWaitingCount || 0, icon: <Clock className="w-6 h-6 text-orange-500" /> },
    { title: "총 누적 문의", value: dashboard?.totalInquiryCount || 0, icon: <FileText className="w-6 h-6 text-primary" /> },
    { title: "제작 사례", value: dashboard?.portfolioCount || 0, icon: <ImageIcon className="w-6 h-6 text-green-500" /> },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">대시보드</h1>
        <p className="text-muted-foreground mt-2">전체 현황 및 신규 문의를 한눈에 확인하세요.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, i) => (
          <Card key={i} className="rounded-none border-border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 rounded-none border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4">
            <CardTitle className="text-lg font-bold">최근 견적 문의</CardTitle>
            <Link href="/admin/inquiries" className="text-sm text-secondary hover:underline">
              전체보기
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {dashboard?.recentInquiries?.length ? (
              <div className="divide-y divide-border">
                {dashboard.recentInquiries.map((inquiry) => (
                  <Link key={inquiry.id} href={`/admin/inquiries/${inquiry.id}`} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                    <div>
                      <div className="font-medium text-primary flex items-center gap-2">
                        {inquiry.companyName || inquiry.managerName}
                        <Badge variant="outline" className="text-xs py-0 h-5 font-normal rounded-none bg-muted/50">
                          {inquiry.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1 line-clamp-1">
                        {inquiry.labelTypes?.join(", ")} • {inquiry.quantityText}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground shrink-0">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">최근 접수된 문의가 없습니다.</div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1 rounded-none border-border shadow-sm">
          <CardHeader className="border-b border-border/50 pb-4">
            <CardTitle className="text-lg font-bold">진행 상태 현황</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {dashboard?.statusSummary?.map((stat) => (
                <div key={stat.status} className="flex items-center justify-between">
                  <span className="font-medium text-primary">{stat.status}</span>
                  <div className="flex items-center gap-4">
                    <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-secondary" 
                        style={{ width: `${Math.max(2, (stat.count / (dashboard.totalInquiryCount || 1)) * 100)}%` }} 
                      />
                    </div>
                    <span className="w-8 text-right text-muted-foreground font-medium">{stat.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
