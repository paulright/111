import { Shield, Users, Award, CheckCircle, Phone, Mail, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "회사소개 | 기업보험 전문 컨설팅 | 기업보험플러스",
  description:
    "손해보험사 법인영업부 출신 전문가가 운영하는 기업보험 전문 컨설팅. 업종별 맞춤형 보험 설계 및 영문계약서 보험 조항 컨설팅 전문.",
  keywords: [
    "기업보험",
    "사업자보험",
    "화재보험",
    "근재보험",
    "사이버보험",
    "영업배상책임보험",
    "생산물배상책임보험",
    "임원배상책임보험",
    "전문인배상책임보험",
    "건설공사보험",
    "의료배상책임보험",
    "기업중대사고배상책임보험",
    "재산종합보험",
    "단체상해보험",
    "개인정보보호배상책임보험",
    "CPCU",
    "영문계약서보험컨설팅",
    "수출입보험",
    "법인보험전문",
    "중소기업보험",
  ],
  openGraph: {
    title: "회사소개 | 기업보험 전문 컨설팅 | 기업보험플러스",
    description: "손해보험사 법인영업부 출신 전문가가 운영하는 기업보험 전문 컨설팅 회사",
    type: "website",
    locale: "ko_KR",
    url: "https://기업보험플러스.com/about",
    siteName: "기업보험플러스",
  },
  twitter: {
    card: "summary_large_image",
    title: "회사소개 | 기업보험 전문 컨설팅",
    description: "손해보험사 법인영업부 출신 전문가의 기업보험 전문 컨설팅",
  },
  alternates: {
    canonical: "https://기업보험플러스.com/about",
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

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "기업보험플러스",
    image: "https://기업보험플러스.com/logo.png",
    description: "前 DB손해보험, 메리츠화재 법인영업부 출신 전문가가 운영하는 기업보험 전문 컨설팅 회사",
    address: {
      "@type": "PostalAddress",
      addressCountry: "KR",
      addressLocality: "서울",
    },
    telephone: "02-6464-3256",
    email: "giupinsu@gmail.com",
    url: "https://기업보험플러스.com",
    areaServed: "KR",
    serviceType: ["기업보험 컨설팅", "법인보험 중개", "영문계약서 보험 컨설팅"],
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: "기업보험플러스 대표",
      jobTitle: "보험 컨설턴트",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "중앙대학교",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Professional Certification",
          name: "CPCU (Chartered Property Casualty Underwriter)",
          recognizedBy: {
            "@type": "Organization",
            name: "The Institutes",
          },
        },
      ],
      worksFor: [
        {
          "@type": "Organization",
          name: "DB손해보험",
          department: "법인영업부",
        },
        {
          "@type": "Organization",
          name: "메리츠화재",
          department: "법인영업부",
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1000",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <div className="min-h-screen bg-gray-50">
        <header className="border-b bg-white sticky top-0 z-50" role="banner">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2" aria-label="기업보험플러스 홈으로 이동">
              <Shield className="h-8 w-8 text-blue-600" aria-hidden="true" />
              <span className="text-2xl font-bold text-gray-900">기업보험플러스</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8" aria-label="주요 메뉴">
              <Link href="/#services" className="text-gray-600 hover:text-blue-600 transition-colors">
                보험상품
              </Link>
              <Link href="/about" className="text-blue-600 font-semibold" aria-current="page">
                회사소개
              </Link>
              <Link href="/inquiry" className="text-gray-600 hover:text-blue-600 transition-colors">
                문의게시판
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                연락처
              </Link>
              <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/inquiry">
                  <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                  상담신청
                </Link>
              </Button>
            </nav>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
              <Link href="/" className="hover:text-blue-600">
                홈
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-gray-900" aria-current="page">
                회사소개
              </span>
            </nav>

            <header className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">기업보험플러스 회사소개</h1>
            </header>

            <article>
              <Card className="mb-12">
                <CardHeader className="text-center">
                  <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <Users className="h-12 w-12 text-blue-600" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-2xl" id="ceo-message">
                    대표 인사말
                  </CardTitle>
                </CardHeader>
                <CardContent className="max-w-4xl mx-auto">
                  <div className="text-lg leading-relaxed text-gray-700 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
                      기업 보험, 이제 '지인 찬스'가 아닌 '전문성'으로 선택해야 합니다.
                    </h2>

                    <p>기업을 운영하시는 대표님과 인사 담당자 여러분, 혹시 이런 경험이 있으십니까?</p>

                    <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-600 my-4">
                      "지인이 보험업에 종사하여, 이번 기회에 기업 보험을 가입하게 되었습니다. 믿고 맡길 수 있을 것이라
                      생각했습니다."
                    </blockquote>

                    <p>
                      하지만 시간이 흘러 우리 기업의 실제 리스크와 보장 내용을 다시 살펴보았을 때, 최적의 선택이었는지
                      확신하기 어려우셨던 경험은 없으신가요? 혹은 주변 기업들의 사례를 접하며 우리의 보험 상품이
                      예상보다 부족하거나 비효율적이라는 느낌을 받으신 적은 없으신지요.
                    </p>

                    <p>
                      국내 가구당 보험 가입률이 98.4%에 달하며, 그 중 61%가 지인을 통해 보험에 가입한다는 통계는
                      '친분'이라는 요소가 보험 선택에 얼마나 큰 영향을 미치는지 보여줍니다. 그러나 역설적으로,{" "}
                      <strong>지인을 통한 보험 가입은 가장 큰 문제를 야기하는 경우</strong>도 상당합니다.
                    </p>

                    <p className="font-semibold text-gray-900">
                      기업 보험은 단순히 개인 보험을 확대하는 개념이 아닙니다. 기업은 사업 특유의 복잡하고 다양한 위험에
                      노출되어 있으며, 이는 일반적인 이해도를 넘어선 전문적인 분석과 맞춤형 설계가 필수적입니다.
                    </p>

                    <div className="bg-red-50 border-l-4 border-red-400 p-4 my-6">
                      <p className="font-semibold text-red-900 mb-3">
                        지인을 통한 보험 가입은 다음과 같은 한계에 직면할 수 있습니다:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start">
                          <span className="text-red-600 mr-2 font-bold">•</span>
                          <span>
                            <strong>기업 특성에 맞지 않는 보장 설계:</strong> 일반적인 보험 상품 지식만으로는 기업의
                            고유한 산업 특성, 업무 프로세스, 잠재적 위험을 심층적으로 분석하기 어렵습니다.
                          </span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-red-600 mr-2 font-bold">•</span>
                          <span>
                            <strong>부적절한 특약 구성:</strong> 기업의 상황을 정확히 반영하지 못한 특약이 포함되거나,
                            필요한 특약이 누락될 수 있습니다.
                          </span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-red-600 mr-2 font-bold">•</span>
                          <span>
                            <strong>복잡한 보험금 청구 과정:</strong> 계약 내용에 대한 충분한 설명 부족으로 사고 발생 시
                            보험금 청구가 지연될 수 있습니다.
                          </span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-red-600 mr-2 font-bold">•</span>
                          <span>
                            <strong>변화하는 기업 환경 대응 부재:</strong> 기업의 성장과 변화에 따른 정기적인 보험 점검
                            및 재설계가 어렵습니다.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-4">저희 기업보험플러스는 다릅니다.</h3>

                    <p>
                      저희 <strong>기업보험플러스</strong>는 단순히 보험 상품을 판매하는 것을 넘어, 기업 고객이 '아는
                      사람'이라는 이유만으로 잠재적 위험과 비효율적인 지출에 노출되는 상황을 방지하고자 설립되었습니다.
                      오직 기업 보험 분야의 심층적인 전문성을 바탕으로, 귀사에 가장 적합하고 비용 효율적인 리스크 관리
                      솔루션을 제공하는 데 집중합니다.
                    </p>

                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-6">
                      <h4 className="font-bold text-xl text-blue-900 mb-4">
                        저희 기업보험플러스가 약속드리는 세 가지 핵심 가치입니다:
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <span className="text-2xl mr-3">⚡</span>
                          <div>
                            <p className="font-semibold text-blue-900">압도적인 전문성</p>
                            <p className="text-sm text-gray-700">
                              귀사의 사업 특성과 잠재적 리스크를 정밀하게 진단하여, 재무적 손실을 최소화하고 기업의 지속
                              성장을 지원할 수 있는 가장 효과적인 보장 플랜을 설계해 드립니다.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <span className="text-2xl mr-3">🔍</span>
                          <div>
                            <p className="font-semibold text-blue-900">철저한 객관성과 비용 효율성</p>
                            <p className="text-sm text-gray-700">
                              시중에 출시된 다양한 보험 상품들을 폭넓게 비교 분석하여, 귀사의 니즈에 가장 부합하는
                              최적의 솔루션을 객관적인 데이터와 함께 제시합니다.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <span className="text-2xl mr-3">🤝</span>
                          <div>
                            <p className="font-semibold text-blue-900">신뢰 기반의 투명한 파트너십</p>
                            <p className="text-sm text-gray-700">
                              관계에서 오는 불편함 없이, 오직 귀사의 이익을 최우선으로 생각하며 투명하고 명확한 상담을
                              제공합니다.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-xl font-bold text-gray-900 text-center mt-8">
                      이제 기업 보험, 더 이상 '지인 찬스'에 의존하지 마십시오.
                      <br />
                      <span className="text-blue-600">기업보험플러스의 전문가</span>와 함께라면,
                      <br />
                      귀사의 미래는 더욱 견고하고 안전하게 보호될 것입니다.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <section aria-labelledby="company-info">
                <h2 id="company-info" className="sr-only">
                  회사 정보
                </h2>
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Shield className="h-5 w-5 mr-2 text-blue-600" aria-hidden="true" />
                        회사 개요
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500">회사명</p>
                        <p className="font-semibold">기업보험플러스</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">주요 사업</p>
                        <p className="font-semibold">기업보험 컨설팅 및 중개업</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">전문 분야</p>
                        <p className="font-semibold">제조업, 건설업, IT업, 의료업 특화 보험</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Award className="h-5 w-5 mr-2 text-blue-600" aria-hidden="true" />
                        전문성 및 경력
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>前 DB손해보험 법인영업부 근무</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>前 메리츠화재 법인영업부 근무</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>CPCU(미국공인손해보험언더라이터) 자격 보유</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>중앙대학교 경영학과 졸업</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>영어통역병 복무</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>1,000여 기업 보험 컨설팅 경험</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>업종별 위험 분석 전문가</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle
                            className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>보험금 청구 및 지급 실무 전문가</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </section>

              <section aria-labelledby="services">
                <Card className="mb-12">
                  <CardHeader>
                    <CardTitle id="services">주요 서비스</CardTitle>
                    <CardDescription>기업보험플러스가 제공하는 전문 서비스를 확인하세요</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="text-center p-6 bg-blue-50 rounded-lg">
                        <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" aria-hidden="true" />
                        <h3 className="font-semibold mb-2">보험 컨설팅</h3>
                        <p className="text-sm text-gray-600">업종별 위험 분석 및 맞춤형 보험 설계</p>
                      </div>
                      <div className="text-center p-6 bg-green-50 rounded-lg">
                        <Users className="h-8 w-8 text-green-600 mx-auto mb-3" aria-hidden="true" />
                        <h3 className="font-semibold mb-2">보험료 절감</h3>
                        <p className="text-sm text-gray-600">기존 보험료 대비 최대 30% 절감</p>
                      </div>
                      <div className="text-center p-6 bg-purple-50 rounded-lg">
                        <Award className="h-8 w-8 text-purple-600 mx-auto mb-3" aria-hidden="true" />
                        <h3 className="font-semibold mb-2">사후 관리</h3>
                        <p className="text-sm text-gray-600">보험금 청구 및 갱신 관리 서비스</p>
                      </div>
                      <div className="text-center p-6 bg-orange-50 rounded-lg">
                        <Globe className="h-8 w-8 text-orange-600 mx-auto mb-3" aria-hidden="true" />
                        <h3 className="font-semibold mb-2">영문계약 지원</h3>
                        <p className="text-sm text-gray-600">수출입 계약서 보험 조항 컨설팅</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>

              <section aria-labelledby="contact-info">
                <Card>
                  <CardHeader>
                    <CardTitle id="contact-info">연락처 정보</CardTitle>
                    <CardDescription>언제든지 편리한 방법으로 연락주세요</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <address className="not-italic">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex items-center space-x-3">
                          <Phone className="h-5 w-5 text-blue-600 flex-shrink-0" aria-hidden="true" />
                          <div>
                            <p className="font-semibold">전화 상담</p>
                            <a href="tel:02-6464-3256" className="text-gray-600 hover:text-blue-600">
                              02-6464-3256
                            </a>
                            <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Mail className="h-5 w-5 text-blue-600 flex-shrink-0" aria-hidden="true" />
                          <div>
                            <p className="font-semibold">이메일</p>
                            <a href="mailto:giupinsu@gmail.com" className="text-gray-600 hover:text-blue-600">
                              giupinsu@gmail.com
                            </a>
                            <p className="text-sm text-gray-500">24시간 접수</p>
                          </div>
                        </div>
                      </div>
                    </address>
                  </CardContent>
                </Card>
              </section>
            </article>

            <section className="text-center mt-12" aria-labelledby="cta-heading">
              <h2 id="cta-heading" className="text-2xl font-bold text-gray-900 mb-4">
                지금 바로 전문가 상담을 받아보세요
              </h2>
              <p className="text-gray-600 mb-6">기업보험 전문가가 직접 상담해드립니다</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/inquiry">무료 상담 신청</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">연락처 보기</Link>
                </Button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  )
}
