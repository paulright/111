"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  CheckCircle,
  Factory,
  Building,
  Hammer,
  Heart,
  Users,
  Laptop,
  Utensils,
  GraduationCap,
  Truck,
} from "lucide-react"

const industryData = {
  manufacturing: {
    name: "제조업",
    icon: Factory,
    color: "blue",
    products: [
      {
        name: "생산물배상책임보험",
        description: "제조한 제품으로 인한 손해 보상",
        features: ["제품 결함으로 인한 피해", "법적 방어비용 지원", "전세계 보장"],
      },
      {
        name: "기업중대사고배상책임보험",
        description: "중대재해처벌법 관련 배상책임 보장",
        features: ["중대산업재해 배상책임", "법적 방어비용", "과징금 및 벌금 보장"],
      },
      {
        name: "화재보험",
        description: "공장 화재 및 자연재해 보장",
        features: ["화재/폭발 손해", "기계설비 보장", "영업손실 보상"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "근재보험",
        description: "제조업 특화 산업재해 보장",
        features: ["작업장 안전사고", "직업병 보장", "기계 조작 사고"],
      },
      {
        name: "영업배상책임보험",
        description: "제조 과정에서의 제3자 피해",
        features: ["방문자 안전사고", "환경오염 배상", "운송 중 사고"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  service: {
    name: "서비스업",
    icon: Users,
    color: "green",
    products: [
      {
        name: "전문인배상책임보험",
        description: "전문업무 수행 중 과실 보상",
        features: ["컨설팅 오류", "설계 실수", "조언 부적절"],
      },
      {
        name: "사이버보험",
        description: "개인정보 유출 및 사이버 공격",
        features: ["개인정보 유출", "해킹 피해", "시스템 복구비용"],
      },
      {
        name: "임원배상책임보험",
        description: "임원의 경영상 과실 보장",
        features: ["경영판단 실수", "주주대표소송", "규제기관 조사"],
      },
      {
        name: "영업배상책임보험",
        description: "서비스 제공 중 제3자 피해",
        features: ["고객 안전사고", "재물 손해", "영업 방해"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  construction: {
    name: "건설업",
    icon: Hammer,
    color: "orange",
    products: [
      {
        name: "건설공사보험",
        description: "건설 공사 중 모든 위험 보장",
        features: ["공사 중 손해", "제3자 배상", "기성고 보장"],
      },
      {
        name: "조립보험",
        description: "기계 및 설비 조립 중 위험 보장",
        features: ["조립 중 손해", "시운전 보장", "제3자 배상책임"],
      },
      {
        name: "완성토목공사물보험",
        description: "완성된 토목공사물의 하자 보장",
        features: ["하자담보책임", "유지보수기간 보장", "구조적 결함"],
      },
      {
        name: "기업중대사고배상책임보험",
        description: "중대재해처벌법 관련 배상책임 보장",
        features: ["중대산업재해 배상책임", "법적 방어비용", "과징금 및 벌금 보장"],
      },
      {
        name: "근재보험",
        description: "건설현장 특화 산업재해",
        features: ["추락 사고", "중장비 사고", "붕괴 사고"],
      },
      {
        name: "건설기계보험",
        description: "건설장비 및 기계 보장",
        features: ["장비 손해", "도난 보장", "운송 중 사고"],
      },
      {
        name: "영업배상책임보험",
        description: "건설 활동으로 인한 제3자 피해",
        features: ["인근 건물 손해", "통행인 안전", "환경 피해"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  medical: {
    name: "병원/의료업",
    icon: Heart,
    color: "red",
    products: [
      {
        name: "의사및병원배상책임보험",
        description: "의료 과실로 인한 손해 보상",
        features: ["의료사고 배상", "오진/오치료", "수술 사고"],
      },
      {
        name: "개인정보보호배상책임보험",
        description: "환자 개인정보 유출 보장",
        features: ["의료정보 유출", "CCTV 유출", "직원 과실"],
      },
      {
        name: "단체상해보험",
        description: "의료진 상해사고 보장",
        features: ["업무 중 상해", "감염사고", "의료기기 사고"],
      },
      {
        name: "화재보험",
        description: "의료시설 화재 및 장비 보장",
        features: ["의료장비 보장", "화재 손해", "영업손실"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  it: {
    name: "IT업",
    icon: Laptop,
    color: "purple",
    products: [
      {
        name: "사이버보험",
        description: "IT 특화 사이버 위험 보장",
        features: ["해킹 공격", "데이터 유출", "서비스 중단"],
      },
      {
        name: "전문인배상책임보험",
        description: "IT 서비스 과실 보상",
        features: ["소프트웨어 오류", "시스템 장애", "데이터 손실"],
      },
      {
        name: "임원배상책임보험",
        description: "IT기업 임원 경영책임 보장",
        features: ["투자자 소송", "규제 위반", "경영판단 실수"],
      },
      {
        name: "영업배상책임보험",
        description: "IT 업무 중 제3자 피해",
        features: ["고객사 시스템 손해", "데이터 손실", "영업 방해"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  retail: {
    name: "유통/소매업",
    icon: Building,
    color: "indigo",
    products: [
      {
        name: "생산물배상책임보험",
        description: "판매 상품으로 인한 손해",
        features: ["상품 결함", "식품 안전", "리콜 비용"],
      },
      {
        name: "화재보험",
        description: "매장 및 창고 화재 보장",
        features: ["매장 화재", "재고 손실", "영업손실"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "도난보험",
        description: "상품 및 현금 도난 보장",
        features: ["상품 도난", "현금 도난", "강도 피해"],
      },
      {
        name: "영업배상책임보험",
        description: "고객 안전사고 및 손해",
        features: ["고객 안전사고", "상품 손해", "시설 결함"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  restaurant: {
    name: "음식점/요식업",
    icon: Utensils,
    color: "yellow",
    products: [
      {
        name: "생산물배상책임보험",
        description: "식품으로 인한 사고 보장",
        features: ["식중독 사고", "이물질 혼입", "알레르기 반응"],
      },
      {
        name: "화재보험",
        description: "주방 화재 및 시설 보장",
        features: ["주방 화재", "가스폭발", "영업손실"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "단체상해보험",
        description: "직원 상해사고 보장",
        features: ["주방 화상", "칼 베임", "미끄러짐 사고"],
      },
      {
        name: "영업배상책임보험",
        description: "고객 안전사고 보장",
        features: ["고객 안전사고", "시설 결함", "서비스 과실"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  education: {
    name: "교육업",
    icon: GraduationCap,
    color: "teal",
    products: [
      {
        name: "학교경영자배상책임보험",
        description: "학교 경영 중 발생하는 배상책임 보장",
        features: ["교육시설 안전사고", "학생 및 교직원 사고", "시설 결함 배상"],
      },
      {
        name: "개인정보보호배상책임보험",
        description: "학생 개인정보 보호",
        features: ["학적정보 유출", "성적정보 유출", "개인정보 오남용"],
      },
      {
        name: "단체상해보험",
        description: "교직원 및 학생 상해 보장",
        features: ["체육활동 사고", "실험실 사고", "현장학습 사고"],
      },
      {
        name: "화재보험",
        description: "교육시설 화재 보장",
        features: ["건물 화재", "교육장비 손해", "도서관 손실"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  transportation: {
    name: "운송업",
    icon: Truck,
    color: "gray",
    products: [
      {
        name: "운송보험",
        description: "운송 중 화물 손해 보장",
        features: ["화물 손해", "운송지연", "하역 사고"],
      },
      {
        name: "적하보험",
        description: "수출입 화물의 운송 중 손해 보장",
        features: ["전위험담보(ICC A)", "분손담보(ICC B/C)", "해상/항공/육상 운송"],
      },
      {
        name: "자동차보험",
        description: "영업용 차량 종합보장",
        features: ["대인/대물 배상", "자차 손해", "무보험차 상해"],
      },
      {
        name: "근재보험",
        description: "운송업 특화 산업재해",
        features: ["운전 중 사고", "하역 작업 사고", "정비 중 사고"],
      },
      {
        name: "영업배상책임보험",
        description: "운송업무 중 제3자 피해",
        features: ["화물 손해 배상", "운송지연 손해", "환경오염"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
  others: {
    name: "기타업종",
    icon: Building,
    color: "slate",
    products: [
      {
        name: "영업배상책임보험",
        description: "업종별 맞춤 배상책임 보장",
        features: ["제3자 피해", "재물 손해", "영업 방해"],
      },
      {
        name: "화재보험",
        description: "사업장 화재 및 자연재해",
        features: ["화재/폭발", "자연재해", "영업손실"],
      },
      {
        name: "재산종합보험",
        description: "화재, 기계, 휴지, 배상책임 통합 보장",
        features: ["4개 부문 통합 보장", "보험료 할인 효과", "편리한 계약 관리"],
      },
      {
        name: "단체상해보험",
        description: "임직원 상해사고 보장",
        features: ["업무 중 상해", "출퇴근 사고", "업무관련 질병"],
      },
      {
        name: "임원배상책임보험",
        description: "임원 경영책임 보장",
        features: ["경영판단 실수", "주주 소송", "규제기관 조사"],
      },
      {
        name: "드론보험",
        description: "드론(무인항공기) 운용 중 발생하는 위험 보장",
        features: ["기체 손해 보상", "제3자 배상책임", "조종자 상해 보장"],
      },
      {
        name: "의료기기배상책임보험",
        description: "의료기기 제조·판매로 인한 배상책임 보장",
        features: ["제품 결함 보상", "의료사고 배상", "리콜 비용 지원"],
      },
      {
        name: "동산종합보험",
        description: "사업장 내 동산의 종합적인 위험 보장",
        features: ["재고자산 보장", "도난/절도 보상", "기계/비품 손해"],
      },
      {
        name: "행사주최자배상책임보험",
        description: "행사 개최 중 발생하는 배상책임 보장",
        features: ["제3자 신체/재물 피해", "치료비 특약", "생산물배상 특약"],
      },
      {
        name: "기타 보험상품 문의",
        description: "업종별 맞춤 보험 상담",
        features: ["전문가 상담", "맞춤 견적", "신속한 답변"],
      },
    ],
  },
}

const getProductSlug = (productName: string) => {
  const slugMap: { [key: string]: string } = {
    생산물배상책임보험: "product-liability",
    사이버보험: "cyber-insurance",
    임원배상책임보험: "directors-officers",
    화재보험: "fire-insurance",
    재산종합보험: "property-package-insurance",
    근재보험: "workers-compensation",
    영업배상책임보험: "commercial-liability",
    전문인배상책임보험: "professional-liability",
    단체상해보험: "group-accident",
    의사및병원배상책임보험: "medical-malpractice",
    개인정보보호배상책임보험: "privacy-protection",
    건설공사보험: "construction-insurance",
    조립보험: "erection-insurance",
    완성토목공사물보험: "completed-civil-works-insurance",
    건설기계보험: "construction-equipment",
    기업중대사고배상책임보험: "major-accident-liability",
    도난보험: "theft-insurance",
    교육기관배상책임보험: "education-liability",
    학교경영자배상책임보험: "school-management-liability",
    운송보험: "cargo-insurance",
    적하보험: "marine-cargo-insurance",
    자동차보험: "auto-insurance",
    드론보험: "drone-insurance",
    의료기기배상책임보험: "medical-device-liability",
    동산종합보험: "movable-property-insurance",
    행사주최자배상책임보험: "event-organizer-liability",
    "기타 보험상품 문의": "other-inquiries",
  }
  return slugMap[productName] || "product-liability"
}

export default function InsuranceProductTabs() {
  const [activeTab, setActiveTab] = useState("manufacturing")

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        border: "border-blue-200",
        btnActive: "bg-blue-600 hover:bg-blue-700",
        btnHover: "hover:bg-blue-100 hover:text-blue-600 hover:border-blue-200",
      },
      green: {
        bg: "bg-green-100",
        text: "text-green-600",
        border: "border-green-200",
        btnActive: "bg-green-600 hover:bg-green-700",
        btnHover: "hover:bg-green-100 hover:text-green-600 hover:border-green-200",
      },
      orange: {
        bg: "bg-orange-100",
        text: "text-orange-600",
        border: "border-orange-200",
        btnActive: "bg-orange-600 hover:bg-orange-700",
        btnHover: "hover:bg-orange-100 hover:text-orange-600 hover:border-orange-200",
      },
      red: {
        bg: "bg-red-100",
        text: "text-red-600",
        border: "border-red-200",
        btnActive: "bg-red-600 hover:bg-red-700",
        btnHover: "hover:bg-red-100 hover:text-red-600 hover:border-red-200",
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        border: "border-purple-200",
        btnActive: "bg-purple-600 hover:bg-purple-700",
        btnHover: "hover:bg-purple-100 hover:text-purple-600 hover:border-purple-200",
      },
      indigo: {
        bg: "bg-indigo-100",
        text: "text-indigo-600",
        border: "border-indigo-200",
        btnActive: "bg-indigo-600 hover:bg-indigo-700",
        btnHover: "hover:bg-indigo-100 hover:text-indigo-600 hover:border-indigo-200",
      },
      yellow: {
        bg: "bg-yellow-100",
        text: "text-yellow-600",
        border: "border-yellow-200",
        btnActive: "bg-yellow-600 hover:bg-yellow-700",
        btnHover: "hover:bg-yellow-100 hover:text-yellow-600 hover:border-yellow-200",
      },
      teal: {
        bg: "bg-teal-100",
        text: "text-teal-600",
        border: "border-teal-200",
        btnActive: "bg-teal-600 hover:bg-teal-700",
        btnHover: "hover:bg-teal-100 hover:text-teal-600 hover:border-teal-200",
      },
      gray: {
        bg: "bg-gray-100",
        text: "text-gray-600",
        border: "border-gray-200",
        btnActive: "bg-gray-600 hover:bg-gray-700",
        btnHover: "hover:bg-gray-100 hover:text-gray-600 hover:border-gray-200",
      },
      slate: {
        bg: "bg-slate-100",
        text: "text-slate-600",
        border: "border-slate-200",
        btnActive: "bg-slate-600 hover:bg-slate-700",
        btnHover: "hover:bg-slate-100 hover:text-slate-600 hover:border-slate-200",
      },
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
  }

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {Object.entries(industryData).map(([key, industry]) => {
          const Icon = industry.icon
          const isActive = activeTab === key
          const colors = getColorClasses(industry.color)

          return (
            <Button
              key={key}
              variant={isActive ? "default" : "outline"}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 ${
                isActive ? `${colors.btnActive} text-white` : `${colors.btnHover}`
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{industry.name}</span>
            </Button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {industryData[activeTab as keyof typeof industryData].products.map((product, index) => {
          const colors = getColorClasses(industryData[activeTab as keyof typeof industryData].color)

          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className={`mx-auto w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center mb-3`}>
                  <CheckCircle className={`h-6 w-6 ${colors.text}`} />
                </div>
                <CardTitle className="text-lg">{product.name}</CardTitle>
                <p className="text-sm text-gray-600">{product.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {product.name === "기타 보험상품 문의" ? (
                  <Button className="w-full mt-4 bg-transparent" variant="outline" asChild>
                    <Link href="/contact">자세히 보기</Link>
                  </Button>
                ) : (
                  <Button className="w-full mt-4 bg-transparent" variant="outline" asChild>
                    <Link href={`/products/${getProductSlug(product.name)}`}>자세히 보기</Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
