import { Shield, Users, FileText, Phone, Mail, MapPin, Star, ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import InsuranceProductTabs from "./components/insurance-product-tabs"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "기업보험플러스 - 손해보험사 출신 전문가의 기업보험 컨설팅",
  description:
    "손해보험사 법인영업부 출신 전문가가 제공하는 맞춤형 기업보험 솔루션. 영업배상책임보험, 화재보험, 사이버보험 등 업종별 특화 상품 상담 및 견적 서비스.",
  openGraph: {
    title: "기업보험플러스 - 기업보험 전문 컨설팅",
    description: "손해보험사 법인영업부 출신 전문가의 맞춤형 기업보험 솔루션",
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">기업보험플러스</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-600 hover:text-blue-600 transition-colors">
              보험상품
            </a>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
              회사소개
            </Link>
            <Link href="/inquiry" className="text-gray-600 hover:text-blue-600 transition-colors">
              문의게시판
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
              연락처
            </Link>
            <Button className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/contact">
                <Phone className="h-4 w-4 mr-2" />
                상담신청
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            기업의 든든한 보험 파트너
            <br />
            <span className="text-blue-600">기업보험플러스</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            <strong className="text-blue-700">손해보험사 법인영업부 출신</strong> 전문가가 제공하는 맞춤형 기업보험
            솔루션으로
            <br />
            귀하의 사업을 안전하게 보호하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3" asChild>
              <Link href="/inquiry">
                무료 견적 문의
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-transparent" asChild>
              <Link href="/contact">상담 예약하기</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">왜 기업보험플러스를 선택해야 할까요?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              <strong>손해보험사 법인영업부 출신</strong>의 전문성과 신뢰성을 바탕으로 최적의 보험 솔루션을 제공합니다
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">전문 컨설팅</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  <strong>손해보험사 법인영업부 출신</strong> 보험 전문가가 귀하의 사업에 최적화된 보험 상품을
                  추천해드립니다
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">맞춤형 솔루션</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">업종별, 규모별 특성을 고려한 맞춤형 보험 포트폴리오를 구성해드립니다</p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">원스톱 서비스</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">가입부터 사후관리까지 모든 과정을 원스톱으로 처리해드립니다</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Insurance Products */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">업종별 보험 상품</h2>
            <p className="text-gray-600">업종에 특화된 맞춤형 보험 상품을 확인해보세요</p>
          </div>
          <InsuranceProductTabs />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">고객 후기</h2>
            <p className="text-gray-600">실제 고객들의 생생한 후기를 확인해보세요</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "손해보험사 출신이라는 전문성이 느껴졌습니다. 우리 회사에 딱 맞는 보험을 가입할 수 있었고, 사후관리도
                  정말 만족스럽습니다."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-semibold">김</span>
                  </div>
                  <div>
                    <p className="font-semibold">김○○ 대표</p>
                    <p className="text-sm text-gray-500">제조업체</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "보험사 내부 사정까지 잘 알고 계셔서 정말 유리한 조건으로 가입할 수 있었습니다. 우리 업종에 특화된
                  보험 상품을 추천해주셔서 정말 도움이 되었습니다."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-semibold">이</span>
                  </div>
                  <div>
                    <p className="font-semibold">이○○ 사장</p>
                    <p className="text-sm text-gray-500">IT서비스업</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "보험료 절약은 물론 보장 범위도 더 넓어져서 정말 만족합니다. 신뢰할 수 있는 파트너를 만난 것 같아요."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-purple-600 font-semibold">박</span>
                  </div>
                  <div>
                    <p className="font-semibold">박○○ 대표</p>
                    <p className="text-sm text-gray-500">건설업</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">문의 및 상담</h2>
              <p className="text-gray-600">전문가가 직접 상담해드립니다. 편리한 방법으로 문의하세요!</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* 문의게시판 안내 카드 */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2 text-blue-600" />
                    온라인 문의게시판
                  </CardTitle>
                  <CardDescription>보험 상품별 전문 상담을 받으실 수 있습니다</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">문의게시판의 장점</h4>
                    <ul className="text-blue-800 text-sm space-y-1">
                      <li>• 보험 상품별 전문 상담</li>
                      <li>• 개인정보 보호 (비공개 처리)</li>
                      <li>• 신속한 전문가 답변</li>
                      <li>• 파일 첨부 가능</li>
                      <li>• 언제든지 확인 가능</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                    <Link href="/inquiry">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      문의게시판에서 상담받기
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* 연락처 정보 */}
              <div className="space-y-8">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>직접 연락</CardTitle>
                    <CardDescription>급하신 경우 직접 연락주세요</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">전화 상담</p>
                        <p className="text-gray-600">02-6464-3256</p>
                        <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">이메일</p>
                        <p className="text-gray-600">giupinsu@gmail.com</p>
                        <p className="text-sm text-gray-500">24시간 문의 가능</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">주소</p>
                        <p className="text-gray-600">서울시 강남구 테헤란로 114, 역삼빌딩</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-green-50">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-3 text-green-900">빠른 상담 예약</h3>
                    <p className="text-green-800 mb-4">
                      전화 상담이 어려우시다면 문의게시판을 통해 상담 예약을 잡아보세요
                    </p>
                    <Button variant="outline" className="w-full bg-white" asChild>
                      <Link href="/contact">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        상담 예약하기
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">기업보험플러스</span>
              </Link>
              <p className="text-gray-400 mb-4">손해보험사 법인영업부 출신 전문가의 기업보험 컨설팅</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">보험 상품</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/products/commercial-liability" className="hover:text-white">
                    영업배상책임보험
                  </Link>
                </li>
                <li>
                  <Link href="/products/workers-compensation" className="hover:text-white">
                    근재보험
                  </Link>
                </li>
                <li>
                  <Link href="/products/fire-insurance" className="hover:text-white">
                    화재보험
                  </Link>
                </li>
                <li>
                  <Link href="/products/cyber-insurance" className="hover:text-white">
                    사이버보험
                  </Link>
                </li>
                <li>
                  <Link href="/products/directors-officers" className="hover:text-white">
                    임원배상책임보험
                  </Link>
                </li>
                <li>
                  <Link href="/products/group-accident" className="hover:text-white">
                    단체상해보험
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">회사 정보</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white">
                    회사소개
                  </Link>
                </li>
                <li>
                  <Link href="/about#expert" className="hover:text-white">
                    전문가 소개
                  </Link>
                </li>
                <li>
                  <Link href="/#testimonials" className="hover:text-white">
                    고객후기
                  </Link>
                </li>
                <li>
                  <Link href="/inquiry" className="hover:text-white">
                    공지사항
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">고객 지원</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/inquiry" className="hover:text-white">
                    견적 문의
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    상담 예약
                  </Link>
                </li>
                <li>
                  <Link href="/contact#faq" className="hover:text-white">
                    자주 묻는 질문
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    개인정보처리방침
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 기업보험플러스. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
