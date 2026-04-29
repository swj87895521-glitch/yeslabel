import { useListAdminFaqs } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function AdminFaq() {
  const { data: response, isLoading } = useListAdminFaqs();
  const faqs = response?.data || [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">FAQ 관리</h1>
          <p className="text-muted-foreground mt-2">고객센터 자주 묻는 질문을 관리합니다.</p>
        </div>
        <Button className="bg-primary rounded-none">
          <Plus className="w-4 h-4 mr-2" />
          FAQ 등록
        </Button>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-none overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[100px]">순서</TableHead>
              <TableHead className="w-[150px]">카테고리</TableHead>
              <TableHead>질문</TableHead>
              <TableHead className="w-[100px] text-right">관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10">데이터를 불러오는 중...</TableCell>
              </TableRow>
            ) : faqs.length > 0 ? (
              faqs.map((faq) => (
                <TableRow key={faq.id}>
                  <TableCell className="text-muted-foreground text-sm">{faq.sortOrder}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{faq.category}</TableCell>
                  <TableCell className="font-medium text-primary">{faq.question}</TableCell>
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
                <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                  등록된 FAQ가 없습니다.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
