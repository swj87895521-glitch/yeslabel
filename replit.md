# 예스물산 의류 라벨 B2B 플랫폼

## Overview

의류 라벨 전문 제조업체 예스물산의 B2B 플랫폼. 케어라벨, 브랜드라벨, 직조라벨, 가죽라벨 등 의류 부자재를 제작하는 프리미엄 B2B 사이트.

## Architecture

pnpm 모노레포 구조:
- `artifacts/yes-mulsan/` — React+Vite 프론트엔드 (포트 24424, `/` 경로)
- `artifacts/api-server/` — Express API 서버 (포트 8080, `/api` 경로)
- `lib/db/` — Drizzle ORM + PostgreSQL 데이터베이스 스키마
- `lib/api-spec/` — OpenAPI 3.1 스펙
- `lib/api-client-react/` — 코드젠 React Query 훅
- `lib/api-zod/` — 코드젠 Zod 스키마

## Public Pages

- `/` — 홈 (Hero, 제품 카테고리, 제작 사례, 주문 프로세스, CTA)
- `/products` — 제품 목록 (카테고리 필터)
- `/products/:slug` — 제품 상세
- `/portfolio` — 제작 사례 목록
- `/portfolio/:id` — 제작 사례 상세
- `/custom-order` — 6단계 견적문의 위자드
- `/custom-order/complete` — 접수 완료 페이지
- `/order-guide` — 주문 가이드
- `/about` — 회사 소개
- `/contact` — 고객센터 문의

## Admin Pages (로그인 필요)

- `/admin/login` — 관리자 로그인 (admin@yesmulsan.com / admin1234)
- `/admin` — 대시보드
- `/admin/inquiries` — 문의 목록
- `/admin/inquiries/:id` — 문의 상세/수정
- `/admin/products` — 제품 관리 CRUD
- `/admin/portfolio` — 제작사례 관리 CRUD
- `/admin/faq` — FAQ 관리 CRUD
- `/admin/settings` — 설정

## Database Tables (Drizzle ORM + PostgreSQL)

- `product_categories` — 제품 카테고리 (9개: 케어라벨, 브랜드라벨, 사이즈라벨, 직조라벨, 인쇄라벨, 행택, 가죽라벨, 실리콘·고무라벨, 와펜·패치)
- `products` — 제품
- `product_images` — 제품 이미지
- `portfolio_items` — 제작 사례
- `portfolio_images` — 제작 사례 이미지
- `faqs` — FAQ
- `inquiries` — 견적문의
- `inquiry_files` — 문의 첨부파일
- `contact_messages` — Contact 문의

## API Endpoints

Base: `/api`
- `GET /healthz`
- `GET /products`, `GET /products/:slug`
- `GET /portfolio`, `GET /portfolio/:id`
- `GET /faqs`
- `POST /inquiries`, `GET /inquiries/:id`
- `POST /contact`
- `GET /admin/dashboard`
- `GET /admin/inquiries`, `GET /admin/inquiries/:id`, `PATCH /admin/inquiries/:id`
- `GET /admin/products`, `POST /admin/products`, `PATCH /admin/products/:id`
- `GET /admin/portfolio`, `POST /admin/portfolio`, `PATCH /admin/portfolio/:id`
- `GET /admin/faqs`, `POST /admin/faqs`, `PATCH /admin/faqs/:id`, `DELETE /admin/faqs/:id`
- `GET /admin/contact-messages`

## Design

- 컬러: Ivory 배경, Deep Navy (#1a2744) 주색, Dark Gold (#c9952a) 포인트
- 폰트: Playfair Display (serif 제목) + Plus Jakarta Sans (본문)
- 관리자 인증: localStorage `isAdminLoggedIn=true` (하드코딩된 인증 정보)

## Key Dependencies

- React 18, Vite, TypeScript
- Tailwind CSS v4, shadcn/ui 컴포넌트
- wouter (라우터), @tanstack/react-query (서버 상태)
- Express v5, Drizzle ORM, node-postgres
- Zod (검증), pino (로깅)
