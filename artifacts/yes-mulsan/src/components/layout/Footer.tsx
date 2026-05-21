import { Link } from "wouter";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-6 inline-block bg-[#fbfaf5] px-4 py-3">
              <img
                src={yesMulsanLogo}
                alt="예스라벨"
                className="h-auto w-56 object-contain"
              />
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-sm mb-8">
              프리미엄 의류 부자재 전문 기업 예스물산은 최고의 품질과 정교한 디테일로 고객의 브랜드 가치를 완성합니다.
            </p>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p>상호명: 예스물산</p>
              <p>대표자: 김대표 | 사업자등록번호: 123-45-67890</p>
              <p>주소: 서울특별시 중구 동호로 123 예스빌딩 1층</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">빠른 메뉴</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">제품소개</Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">제작사례</Link>
              </li>
              <li>
                <Link href="/order-guide" className="hover:text-white transition-colors">주문가이드</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">회사소개</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">고객센터</h4>
            <div className="space-y-4 text-sm text-primary-foreground/80">
              <div>
                <p className="text-xs text-primary-foreground/60 mb-1">상담/문의</p>
                <p className="text-xl font-semibold text-white">02-1234-5678</p>
              </div>
              <div>
                <p className="text-xs text-primary-foreground/60 mb-1">이메일</p>
                <p>contact@yesmulsan.com</p>
              </div>
              <div>
                <p className="text-xs text-primary-foreground/60 mb-1">운영시간</p>
                <p>평일 09:00 - 18:00</p>
                <p>점심 12:00 - 13:00</p>
                <p>주말 및 공휴일 휴무</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row items-center justify-between text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} YESMULSAN. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary-foreground/80">개인정보처리방침</Link>
            <Link href="/terms" className="hover:text-primary-foreground/80">이용약관</Link>
            <Link href="/admin/login" className="hover:text-primary-foreground/80">관리자 로그인</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
