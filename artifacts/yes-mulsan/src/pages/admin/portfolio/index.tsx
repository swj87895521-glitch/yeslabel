import { useListAdminPortfolio } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function AdminPortfolio() {
  const { data: response, isLoading } = useListAdminPortfolio();
  const items = response?.data || [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">제작사례 관리</h1>
          <p className="text-muted-foreground mt-2">포트폴리오 갤러리에 노출되는 제작 사례를 관리합니다.</p>
        </div>
        <Button className="bg-primary rounded-none">
          <Plus className="w-4 h-4 mr-2" />
          새 사례 등록
        </Button>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-none overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-16">이미지</TableHead>
              <TableHead className="w-[150px]">분류</TableHead>
              <TableHead>타이틀</TableHead>
              <TableHead className="w-[100px] text-center">상태</TableHead>
              <TableHead className="w-[100px] text-right">관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">데이터를 불러오는 중...</TableCell>
              </TableRow>
            ) : items.length > 0 ? (
              items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="w-10 h-10 bg-muted overflow-hidden border border-border/50">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{item.labelType}</TableCell>
                  <TableCell className="font-medium text-primary">{item.title}</TableCell>
                  <TableCell className="text-center">
                    {item.isActive ? 
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 rounded-none">노출중</Badge> : 
                      <Badge variant="outline" className="bg-gray-100 text-gray-500 rounded-none">숨김</Badge>
                    }
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none">
                        <Edit className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none text-destructive hover:bg-destructive/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  등록된 제작사례가 없습니다.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
