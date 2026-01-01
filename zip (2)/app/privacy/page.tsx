import { ArrowLeft, Shield } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "개인정보처리방침 - 기업보험플러스",
  description: "기업보험플러스의 개인정보 수집, 이용, 보관 및 파기에 관한 정책을 안내합니다.",
  openGraph: {
    title: "개인정보처리방침 - 기업보험플러스",
    description: "개인정보 보호 정책 안내",
  },
}

export default function PrivacyPage() {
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
            <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
              연락처
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-blue-600">
              홈
            </Link>
            <span>/</span>
            <span className="text-gray-900">개인정보처리방침</span>
          </div>

          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">개인정보처리방침</h1>
            <p className="text-xl text-gray-600">
              기업보험플러스는 고객의 개인정보를 소중히 여기며 안전하게 보호합니다
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>개인정보처리방침</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제1조 (개인정보의 처리목적)</h3>
                  <p className="text-gray-700 mb-4">
                    기업보험플러스는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적
                    이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보보호법 제18조에 따라 별도의
                    동의를 받는 등 필요한 조치를 이행할 예정입니다.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>보험 상담 및 견적 제공</li>
                    <li>고객 문의사항 처리 및 답변</li>
                    <li>보험 계약 체결 및 관리</li>
                    <li>서비스 개선을 위한 통계 분석</li>
                    <li>법령상 의무 이행</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제2조 (개인정보의 처리 및 보유기간)</h3>
                  <p className="text-gray-700 mb-4">
                    기업보험플러스는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에
                    동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>상담 및 문의: 처리 완료 후 3년</li>
                    <li>보험 계약 관련: 계약 종료 후 5년</li>
                    <li>웹사이트 방문기록: 3개월</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제3조 (개인정보의 제3자 제공)</h3>
                  <p className="text-gray-700 mb-4">
                    기업보험플러스는 개인정보를 제1조(개인정보의 처리목적)에서 명시한 범위 내에서만 처리하며, 정보주체의
                    동의, 법률의 특별한 규정 등 개인정보보호법 제17조에 해당하는 경우에만 개인정보를 제3자에게
                    제공합니다.
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제4조 (개인정보처리의 위탁)</h3>
                  <p className="text-gray-700 mb-4">
                    기업보험플러스는 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고
                    있습니다.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>웹사이트 운영 및 관리: 호스팅 서비스 제공업체</li>
                    <li>이메일 발송: 이메일 서비스 제공업체</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제5조 (정보주체의 권리·의무 및 행사방법)</h3>
                  <p className="text-gray-700 mb-4">
                    정보주체는 기업보험플러스에 대해 언제든지 다음 각 호의 개인정보 보호 관련 권리를 행사할 수 있습니다.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>개인정보 처리현황 통지요구</li>
                    <li>개인정보 열람요구</li>
                    <li>개인정보 정정·삭제요구</li>
                    <li>개인정보 처리정지요구</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제6조 (개인정보의 안전성 확보조치)</h3>
                  <p className="text-gray-700 mb-4">
                    기업보험플러스는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>관리적 조치: 내부관리계획 수립·시행, 정기적 직원 교육</li>
                    <li>
                      기술적 조치: 개인정보처리시스템 등의 접근권한 관리, 접근통제시스템 설치, 고유식별정보 등의 암호화,
                      보안프로그램 설치
                    </li>
                    <li>물리적 조치: 전산실, 자료보관실 등의 접근통제</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제7조 (개인정보보호책임자)</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>개인정보보호책임자</strong>
                    </p>
                    <ul className="text-gray-700 space-y-1">
                      <li>연락처: 02-6464-3256</li>
                      <li>이메일: giupinsu@gmail.com</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">제8조 (개인정보처리방침 변경)</h3>
                  <p className="text-gray-700">
                    이 개인정보처리방침은 2024년 1월 1일부터 적용되며, 법령·정책 또는 보안기술의 변경에 따라 내용의
                    추가·삭제 및 수정이 있을 시에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.
                  </p>
                </section>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                홈으로 돌아가기
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
