import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Package, Tag, Palette, Scissors, ScissorsSquare, Trello } from "lucide-react";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import heroImage from "@assets/예스물산_이미지_1777447257112.png";

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalScroll = sectionRef.current.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / (totalScroll * 0.6)));
      setProgress(p);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const imageOpacity = 1 - progress * 0.55;
  const textOpacity = Math.max(0, Math.min(1, (progress - 0.25) / 0.5));
  const textY = (1 - textOpacity) * 32;

  return (
    <div className="w-full">
      {/* Hero Section — sticky scroll effect */}
      <div ref={sectionRef} className="relative" style={{ height: "200vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden bg-[#f5f0eb]">

          {/* Full image — always fully visible, centered */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: imageOpacity }}
          >
            <img
              src={heroImage}
              alt="예스물산 라벨 제품 쇼케이스"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Text overlay — fades in on scroll */}
          <div
            className="absolute inset-0 flex items-center"
            style={{
              opacity: textOpacity,
              transform: `translateY(${textY}px)`,
              background: `rgba(245, 240, 235, ${progress * 0.75})`,
              pointerEvents: textOpacity > 0.1 ? "auto" : "none",
            }}
          >
            <div className="container mx-auto px-4 md:px-8">
              <div className="max-w-2xl">
                <span className="inline-block py-1 px-3 mb-6 bg-secondary/10 text-secondary border border-secondary/20 font-medium text-sm rounded-none">
                  Premium B2B Label Manufacturer
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary leading-[1.1] mb-6">
                  브랜드를 완성하는 <br />
                  <span className="text-secondary">정교한 디테일.</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                  예스물산은 최고급 의류 라벨부터 패키징 부자재까지,
                  당신의 브랜드 가치를 한 차원 높여줄 프리미엄 제작 솔루션을 제공합니다.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/custom-order">
                    <Button size="lg" className="h-14 px-8 text-base rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                      견적 문의하기
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/portfolio">
                    <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-none border-primary/20 hover:bg-primary/5">
                      제작 사례 보기
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Categories Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">제품 카테고리</h2>
            <p className="text-muted-foreground text-lg">다양한 소재와 기법으로 제작되는 프리미엄 라벨을 만나보세요.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { name: "케어라벨", icon: <Tag className="w-8 h-8" /> },
              { name: "브랜드라벨", icon: <Palette className="w-8 h-8" /> },
              { name: "직조라벨", icon: <Trello className="w-8 h-8" /> },
              { name: "인쇄라벨", icon: <Package className="w-8 h-8" /> },
              { name: "행택", icon: <Tag className="w-8 h-8" /> },
              { name: "가죽라벨", icon: <Scissors className="w-8 h-8" /> },
              { name: "실리콘고무라벨", icon: <CheckCircle2 className="w-8 h-8" /> },
              { name: "와펜/패치", icon: <ScissorsSquare className="w-8 h-8" /> },
            ].map((category, i) => (
              <Link key={i} href="/products">
                <div className="group p-8 border border-border bg-card hover:border-secondary/50 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center cursor-pointer h-full">
                  <div className="mb-4 p-4 bg-muted text-primary rounded-full group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteCTASection />
    </div>
  );
}
