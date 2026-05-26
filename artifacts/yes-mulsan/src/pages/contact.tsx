import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateContactMessage } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { companyInfo } from "@/data/company-info";

const formSchema = z.object({
  inquiryType: z.enum(["quote", "samplebook", "consulting", "general"]),
  name: z.string().min(2, "이름을 입력해주세요"),
  companyName: z.string().optional(),
  email: z.string().email("유효한 이메일을 입력해주세요").optional().or(z.literal("")),
  phone: z.string().min(9, "연락처를 입력해주세요"),
  message: z.string().min(10, "내용을 10자 이상 입력해주세요"),
  privacyAgreed: z.boolean().refine(val => val === true, { message: "개인정보 수집에 동의해주세요" }),
});

export default function Contact() {
  const { toast } = useToast();
  const createMessage = useCreateContactMessage();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inquiryType: "general" as const,
      name: "",
      companyName: "",
      email: "",
      phone: "",
      message: "",
      privacyAgreed: false,
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createMessage.mutate(
      { data: values },
      {
        onSuccess: () => {
          setIsSubmitted(true);
          toast({
            title: "문의가 접수되었습니다.",
            description: "담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.",
          });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "오류가 발생했습니다.",
            description: "다시 시도해주세요.",
          });
        }
      }
    );
  };

  return (
    <div className="w-full">
      <div className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">고객센터</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            예스물산에 궁금하신 점이 있으신가요? 언제든 편하게 문의해주세요.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-serif font-bold text-primary mb-6">Contact Info</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm mb-1">고객센터</h4>
                    <p className="text-muted-foreground">{companyInfo.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm mb-1">이메일</h4>
                    <p className="text-muted-foreground">{companyInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm mb-1">운영시간</h4>
                    <p className="text-muted-foreground">{companyInfo.operatingHours.weekday}</p>
                    <p className="text-muted-foreground">{companyInfo.operatingHours.lunch}</p>
                    <p className="text-muted-foreground text-sm mt-1">* {companyInfo.operatingHours.holiday}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm mb-1">오시는 길</h4>
                    <p className="text-muted-foreground">
                      {companyInfo.addressLine1}
                      <br />
                      {companyInfo.addressLine2}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-primary text-primary-foreground">
              <h3 className="font-bold text-lg mb-2">빠른 맞춤 견적이 필요하신가요?</h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                제작을 원하시는 라벨의 구체적인 스펙이 있다면 맞춤 견적 문의를 이용해주세요.
              </p>
              <Button variant="secondary" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-none" asChild>
                <a href="/custom-order">견적 문의 바로가기</a>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border p-8 md:p-12">
              <h2 className="text-2xl font-serif font-bold text-primary mb-8">문의 작성</h2>
              
              {isSubmitted ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-4">문의가 접수되었습니다</h3>
                  <p className="text-muted-foreground mb-8">
                    담당자가 내용을 확인한 후 기재해주신 연락처로 빠른 시일 내에 답변 드리겠습니다.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-none px-8">
                    새 문의 작성하기
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="inquiryType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>문의 유형</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-border">
                                  <SelectValue placeholder="선택해주세요" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="general">일반 문의</SelectItem>
                                <SelectItem value="bulk_order">대량 제작 문의</SelectItem>
                                <SelectItem value="partnership">제휴 제안</SelectItem>
                                <SelectItem value="other">기타</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>담당자명 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Input placeholder="홍길동" className="rounded-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="companyName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>회사/브랜드명</FormLabel>
                            <FormControl>
                              <Input placeholder="예스물산" className="rounded-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>연락처 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Input placeholder="010-0000-0000" className="rounded-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>이메일 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Input placeholder="example@email.com" className="rounded-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>문의 내용 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="문의하실 내용을 상세히 적어주시면 더욱 정확한 답변이 가능합니다." 
                                className="min-h-[150px] rounded-none resize-y" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-14 text-base rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={createMessage.isPending}
                    >
                      {createMessage.isPending ? "제출 중..." : "문의하기"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
