import { Globe, CheckCircle, FileText, Shield, Phone, Mail, AlertCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "영문계약서 보험컨설팅 | 수출입 계약 보험 조항 전문 | 기업보험플러스",
  description:
    "수출시 영문 공급계약서의 보험 요구조건(Insurance Requirements) 검토 및 컨설팅. CPCU 자격과 영어통역병 경력을 바탕으로 한 전문 서비스. 해외 바이어와의 계약서 보험 조항 해석 및 Certificate of Insurance 발급 지원.",
  keywords: [
    "영문계약서",
    "보험컨설팅",
    "Insurance Requirements",
    "Certificate of Insurance",
    "수출계약",
    "공급계약서",
    "해외바이어",
    "보험조항",
    "CPCU",
    "영문계약",
    "수출입보험",
    "계약서검토",
    "보험요구조건",
  ],
  openGraph: {
    title: "영문계약서 보험컨설팅 | 기업보험플러스",
    description: "수출시 영문 계약서의 복잡한 보험 조항을 명확하게 해석하고 최적의 보험을 제안합니다.",
    type: "website",
    locale: "ko_KR",
    url: "https://기업보험플러스.com/english-contract",
    siteName: "기업보험플러스",
  },
  twitter: {
    card: "summary_large_image",
    title: "영문계약서 보험컨설팅 | 기업보험플러스",
    description: "수출 계약서의 보험 조항, 전문가가 명쾌하게 해결해드립니다.",
  },
  alternates: {
    canonical: "https://기업보험플러스.com/english-contract",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function EnglishContractPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "영문계약서 보험컨설팅",
    provider: {
      "@type": "Organization",
      name: "기업보험플러스",
      telephone: "02-6464-3256",
      email: "giupinsu@gmail.com",
    },
    description: "수출입 영문 계약서의 보험 요구조건 검토 및 컨설팅 서비스",
    areaServed: "KR",
    audience: {
      "@type": "Audience",
      audienceType: "수출입 기업",
    },
    offers: {
      "@type": "Offer",
      description: "영문 계약서 보험 조항 분석 및 보험 가입 컨설팅",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-gray-50">
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">기업보험플러스</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/#services" className="text-gray-600 hover:text-blue-600 transition-colors">
                보험상품
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                회사소개
              </Link>
              <Link href="/english-contract" className="text-blue-600 font-semibold">
                영문계약서 컨설팅
              </Link>
              <Link href="/inquiry" className="text-gray-600 hover:text-blue-600 transition-colors">
                문의게시판
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                연락처
              </Link>
              <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/inquiry">
                  <Phone className="h-4 w-4 mr-2" />
                  상담신청
                </Link>
              </Button>
            </nav>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
              <Link href="/" className="hover:text-blue-600">
                홈
              </Link>
              <span>/</span>
              <span className="text-gray-900">영문계약서 보험컨설팅</span>
            </nav>

            <header className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
                <Globe className="h-10 w-10 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                영문계약서 보험컨설팅
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                수출 계약서의 복잡한 보험 조항, 이제 명쾌하게 해결하세요
              </p>
            </header>

            <Card className="mb-12 border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="flex items-center text-orange-900">
                  <AlertCircle className="h-6 w-6 mr-2" />
                  이런 어려움을 겪고 계시지 않나요?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p className="text-lg leading-relaxed">
                    해외 바이어들과 수출 공급계약을 위해 영문계약서를 주고받다보면 보험에 대한 조항이 나옵니다.
                  </p>
                  <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold text-xl">•</span>
                        <span className="text-orange-900"><strong>보험용어도 생소한데 영어로 되어 있어</strong> 정확한 의미를 파악하기 어렵습니다</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold text-xl">•</span>
                        <span className="text-orange-900"><strong>조건도 복잡하고</strong> 어떤 보험을 가입해야 할지 막막합니다</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold text-xl">•</span>
                        <span className="text-orange-900"><strong>주위에 물어볼 곳도 마땅치 않아</strong> 혼자 고민하게 됩니다</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-lg leading-relaxed">
                    공급계약과정 초기에 바이어측에서 가입하고 있는 보험에 대한 <strong className="text-blue-600">Certificate of Insurance</strong>를 요구하기도 하고, 보험료가 얼마인지 물어보기도 합니다.
                  </p>
                  <p className="text-lg leading-relaxed">
                    그런데 정작 바이어도 보험조건에 대해 잘 모르고 있는 경우도 많습니다.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">기업보험플러스의 영문계약서 보험컨설팅</CardTitle>
                <CardDescription className="text-blue-700 text-base">
                  중앙대학교 경영학과 졸업과 영어통역병 복무로 쌓은 글로벌 감각, CPCU(미국공인손해보험언더라이터) 자격으로 검증된 국제 보험 전문 지식을 바탕으로 여러분의 수출입 계약을 안전하게 지원합니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="bg-white">
                    <CardHeader>
                      <FileText className="h-8 w-8 text-blue-600 mb-2" />
                      <CardTitle className="text-lg">계약서 보험 조항 분석</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>영문 계약서의 Insurance Requirements 상세 분석</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>보험 용어의 정확한 한글 해석</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>계약서 요구사항에 맞는 보험 추천</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <Shield className="h-8 w-8 text-green-600 mb-2" />
                      <CardTitle className="text-lg">보험 가입 컨설팅</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>계약 조건에 부합하는 최적의 보험 상품 선정</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>보험료 견적 및 비교 분석</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>보험 가입 대행 및 증권 발급 지원</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <FileText className="h-8 w-8 text-purple-600 mb-2" />
                      <CardTitle className="text-lg">Certificate 발급 지원</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>Certificate of Insurance 발급 대행</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>바이어 요구사항에 맞는 서류 작성</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>영문 보험 증명서 검토 및 확인</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-white">
                    <CardHeader>
                      <Globe className="h-8 w-8 text-orange-600 mb-2" />
                      <CardTitle className="text-lg">단계별 진행 지원</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>계약 단계별 보험 이슈 사전 검토</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>바이어와의 보험 관련 커뮤니케이션 지원</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>계약 이행 중 보험 사후관리</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-12">
              <CardHeader>
                <CardTitle>영문계약서 보험컨설팅 프로세스</CardTitle>
                <CardDescription>체계적인 단계별 지원으로 안전한 수출 계약을 도와드립니다</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    {
                      step: 1,
                      title: "계약서 검토 단계",
                      desc: "영문 공급계약서의 보험 조항(Insurance Requirements) 상세 분석",
                    },
                    {
                      step: 2,
                      title: "요구사항 파악",
                      desc: "바이어가 요구하는 보험 종류, 보장한도, 특약 조건 등을 명확히 파악",
                    },
                    {
                      step: 3,
                      title: "보험 상품 제안",
                      desc: "계약 조건에 부합하는 최적의 보험 상품 추천 및 견적 제공",
                    },
                    {
                      step: 4,
                      title: "보험 가입 진행",
                      desc: "선택한 보험 상품 가입 대행 및 증권 발급",
                    },
                    {
                      step: 5,
                      title: "Certificate 발급",
                      desc: "바이어에게 제출할 Certificate of Insurance 작성 및 발급",
                    },
                    {
                      step: 6,
                      title: "사후 관리",
                      desc: "계약 이행 중 보험 관련 이슈 발생 시 지속적 지원",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                        {item.step < 6 && <div className="w-px h-6 bg-gray-300 ml-5 mt-2"></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mb-12 bg-green-50 border-2 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-900">기업보험플러스만의 강점</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <Shield className="h-8 w-8 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-green-900 mb-2">국제 보험 전문성</h4>
                    <p className="text-sm text-green-800">
                      CPCU(미국공인손해보험언더라이터) 자격으로 검증된 국제 보험 전문 지식
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <Globe className="h-8 w-8 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-green-900 mb-2">영어 실무 능력</h4>
                    <p className="text-sm text-green-800">
                      영어통역병 복무 경력과 중앙대 경영학과 졸업으로 쌓은 글로벌 감각
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <FileText className="h-8 w-8 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-green-900 mb-2">실전 경험</h4>
                    <p className="text-sm text-green-800">
                      1,000여 기업의 보험 컨설팅 경험을 바탕으로 한 실무 중심 서비스
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    영문계약서 보험 조항, 더 이상 혼자 고민하지 마세요
                  </h3>
                  <p className="text-blue-100 mb-6 text-lg">
                    수출 계약의 보험 조항이 복잡하다면, 지금 바로 전문가의 도움을 받으세요
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="secondary" asChild>
                      <Link href="/inquiry">무료 상담 신청</Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      <a href="tel:02-6464-3256">02-6464-3256</a>
                    </Button>
                  </div>
                  <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-blue-100">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      <a href="mailto:giupinsu@gmail.com" className="hover:text-white">
                        giupinsu@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </>
  )
}
