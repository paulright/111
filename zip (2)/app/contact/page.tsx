import { Shield, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "연락처 - 기업보험 전문가 상담",
  description:
    "기업보험플러스 연락처 정보입니다. 전화, 이메일, 문의게시판을 통해 언제든지 전문가 상담을 받으실 수 있습니다.",
  openGraph: {
    title: "연락처 - 기업보험플러스",
    description: "기업보험 전문가 상담 연락처 정보",
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
            <Link href="/inquiry" className="text-gray-600 hover:text-blue-600 transition-colors">
              문의게시판
            </Link>
            <Link href="/contact" className="text-blue-600 font-semibold">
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

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-blue-600">
              홈
            </Link>
            <span>/</span>
            <span className="text-gray-900">연락처</span>
          </div>

          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">연락처</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              기업보험 전문가와 직접 상담하세요. 다양한 방법으로 연락 가능합니다.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Phone Contact */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Phone className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">전화 상담</CardTitle>
                <CardDescription>즉시 전문가와 직접 상담 가능</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div>
                  <p className="text-3xl font-bold text-blue-600 mb-2">02-6464-3256</p>
                  <div className="flex items-center justify-center space-x-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>평일 09:00 - 18:00</span>
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">전화 상담의 장점</h4>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• 즉시 전문가와 직접 대화</li>
                    <li>• 복잡한 내용도 쉽게 설명</li>
                    <li>• 실시간 질의응답 가능</li>
                    <li>• 긴급한 문의사항 즉시 해결</li>
                  </ul>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                  <a href="tel:02-6464-3256">
                    <Phone className="h-4 w-4 mr-2" />
                    지금 전화하기
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Online Inquiry */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl">온라인 문의</CardTitle>
                <CardDescription>문의게시판을 통한 전문 상담</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">문의게시판 활용</p>
                  <p className="text-gray-600">24시간 언제든지 문의 가능</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">온라인 문의의 장점</h4>
                  <ul className="text-green-800 text-sm space-y-1">
                    <li>• 24시간 언제든지 문의 가능</li>
                    <li>• 파일 첨부로 정확한 상담</li>
                    <li>• 개인정보 보호 (비공개 처리)</li>
                    <li>• 상담 내용 기록 보관</li>
                  </ul>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
                  <Link href="/inquiry">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    문의게시판 바로가기
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>상세 연락처 정보</CardTitle>
              <CardDescription>기업보험플러스의 모든 연락처 정보를 확인하세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">전화번호</h3>
                    <p className="text-gray-600 mb-1">02-6464-3256</p>
                    <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
                    <p className="text-sm text-gray-500">토요일 09:00 - 13:00</p>
                    <p className="text-sm text-gray-500">일요일 및 공휴일 휴무</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">이메일</h3>
                    <p className="text-gray-600 mb-1">
                      <strong>giupinsu@gmail.com</strong>
                    </p>
                    <p className="text-sm text-gray-500">24시간 접수 가능</p>
                    <p className="text-sm text-gray-500">영업일 기준 24시간 내 답변</p>
                    <p className="text-sm font-semibold text-green-600 mt-2">이메일로도 편리하게 문의하세요!</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">사무실 주소</h3>
                    <p className="text-gray-600 mb-1">서울시 강남구 테헤란로 114, 역삼빌딩</p>
                    <p className="text-sm text-gray-500">지하철 2호선 강남역 도보 5분</p>
                    <p className="text-sm text-gray-500">편리한 교통 접근성</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-blue-600" />
                운영시간
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">전화 상담 시간</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">평일 (월-금)</span>
                      <span className="font-semibold">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">토요일</span>
                      <span className="font-semibold">09:00 - 13:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">일요일 및 공휴일</span>
                      <span className="text-red-600">휴무</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">온라인 문의</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">문의 접수</span>
                      <span className="font-semibold text-green-600">24시간 가능</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">답변 시간</span>
                      <span className="font-semibold">영업일 24시간 내</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">긴급 문의</span>
                      <span className="font-semibold">당일 답변</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>자주 묻는 질문</CardTitle>
              <CardDescription>연락 전 자주 묻는 질문을 확인해보세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Q. 상담비용이 있나요?</h4>
                  <p className="text-gray-600">
                    A. 모든 상담은 무료입니다. 견적 제공 및 보험 설계 상담도 무료로 진행됩니다.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Q. 전국 어디서나 상담 가능한가요?</h4>
                  <p className="text-gray-600">
                    A. 네, 전국 어디서나 전화 및 온라인 상담이 가능하며, 필요시 직접 방문 상담도 가능합니다.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Q. 기존 보험과 비교 상담도 가능한가요?</h4>
                  <p className="text-gray-600">
                    A. 네, 기존 보험증권을 확인하여 보장내용 분석 및 개선방안을 제시해드립니다.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Q. 얼마나 빨리 답변을 받을 수 있나요?</h4>
                  <p className="text-gray-600">
                    A. 전화 상담은 즉시 가능하며, 온라인 문의는 영업일 기준 24시간 내 답변드립니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">지금 바로 전문가와 상담하세요</h2>
            <p className="text-gray-600 mb-6">20년 경력의 손해보험사 출신 전문가가 직접 상담해드립니다</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                <a href="tel:02-6464-3256">
                  <Phone className="h-4 w-4 mr-2" />
                  지금 전화하기
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/inquiry">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  온라인 문의하기
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
