import { ArrowLeft, CheckCircle, Phone, Shield, AlertTriangle, FileText, Users, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

// 보험 상품 데이터
const insuranceProducts = {
  "product-liability": {
    name: "생산물배상책임보험",
    category: "제조업/유통업",
    description: "제조한 제품이나 판매한 상품으로 인한 손해를 보상하는 보험",
    shortDesc: "제품 결함으로 인한 피해를 종합적으로 보장",
    coverageAmount: "10억원 (예시)",
    features: [
      "제품 결함으로 인한 신체/재물 피해 보상",
      "법적 방어비용 및 소송비용 지원",
      "순수경제손실 보장",
      "전 세계 보장 (수출업체)",
      "제품 회수 및 교체비용 지원",
    ],
    coverage: {
      bodily: "신체피해: 1사고당 5억원 (예시)",
      property: "재물피해: 1사고당 3억원 (예시)",
      legal: "법적방어비용: 1억원 (예시)",
      recall: "제품회수비용: 1사고당 2억원 (예시)",
    },
    exclusions: [
      "고의 또는 중과실로 인한 손해",
      "전쟁, 내란, 테러로 인한 손해",
      "핵위험으로 인한 손해",
      "석면 관련 손해",
      "유전자변형 관련 손해",
    ],
    process: [
      "온라인 또는 전화 상담 신청",
      "가입설문서 및 필요서류 제출",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 보험료 납입",
      "보험증권 발급 완료",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "제품 카탈로그 및 사양서",
      "품질인증서 (해당시)",
      "수출실적 증명서 (수출업체)",
      "기존 보험증권 (갱신시)",
    ],
  },
  "major-accident-liability": {
    name: "기업중대사고배상책임보험",
    category: "제조업/건설업",
    description: "중대재해처벌법에 따른 중대산업재해로 인한 배상책임을 보장하는 보험",
    shortDesc: "중대재해처벌법 관련 배상책임 및 법적 비용을 종합 보장",
    coverageAmount: "30억원 (예시)",
    features: [
      "중대산업재해로 인한 손해배상책임 보장",
      "경영책임자 개인의 법적 방어비용",
      "과징금 및 벌금 보장 (특약)",
      "위기관리 및 PR비용 지원",
      "산업안전보건법 위반 손해 보상",
    ],
    coverage: {
      damages: "손해배상: 1사고당 20억원 (예시)",
      legal: "법적방어비용: 1사고당 5억원 (예시)",
      fine: "과징금/벌금: 1사고당 3억원 (예시)",
      crisis: "위기관리비용: 1사고당 2억원 (예시)",
    },
    exclusions: [
      "고의적인 법규 위반",
      "안전보건조치 의무 불이행의 고의성",
      "전쟁, 내란, 테러",
      "핵위험",
      "지진, 화산폭발, 해일 (특약 가입시 보장)",
    ],
    process: [
      "안전보건관리체계 현황 진단",
      "가입설문서 및 안전관리 서류 제출",
      "현장 안전점검 (필요시)",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "안전보건관리규정",
      "산업안전보건위원회 구성현황",
      "최근 3년간 산업재해 발생현황",
      "안전교육 실시현황",
    ],
  },
  "cyber-insurance": {
    name: "사이버보험",
    category: "IT업/전업종",
    description: "사이버 공격 및 개인정보 유출로 인한 손해를 보상하는 보험",
    shortDesc: "해킹, 개인정보 유출 등 사이버 위험을 종합 보장",
    coverageAmount: "20억원 (예시)",
    features: [
      "개인정보 유출 대응비용 지원",
      "해킹 공격으로 인한 시스템 복구비용",
      "사이버 갈취 대응 및 협상비용",
      "영업중단 손실 보상",
      "법적 방어비용 및 과징금 지원",
    ],
    coverage: {
      privacy: "개인정보 유출: 1사고당 10억원 (예시)",
      system: "시스템 복구: 1사고당 5억원 (예시)",
      business: "영업중단: 1일 최대 500만원, 최대 90일 (예시)",
      legal: "법적방어비용: 1사고당 2억원 (예시)",
    },
    exclusions: [
      "고의적인 법규 위반",
      "시스템 업그레이드 비용",
      "기존 시스템 결함",
      "전쟁, 테러로 인한 손해",
      "내부자의 고의적 행위",
    ],
    process: [
      "사이버 보안 현황 진단",
      "가입설문서 및 개인정보 처리 현황 확인",
      "위험도 평가 및 보험료 산출",
      "보안 강화 조치 이행",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "개인정보처리업 신고증명서",
      "정보보호 관리체계 인증서 (해당시)",
      "개인정보 처리방침",
      "시스템 구성도 및 보안현황",
    ],
  },
  "directors-officers": {
    name: "임원배상책임보험",
    category: "전업종",
    description: "임원의 경영상 과실로 인한 손해를 보상하는 보험",
    shortDesc: "임원의 경영판단 실수 및 법적 책임을 보장",
    coverageAmount: "50억원 (예시)",
    features: [
      "주주대표소송 방어비용 지원",
      "규제기관 조사 대응비용",
      "경영판단 실수로 인한 손해배상",
      "임원 개인자산 보호",
      "회사 배상책임 보장",
    ],
    coverage: {
      individual: "임원 개인: 1사고당 30억원 (예시)",
      company: "회사 배상: 1사고당 20억원 (예시)",
      investigation: "조사비용: 1사고당 3억원 (예시)",
      crisis: "위기관리비용: 1사고당 1억원 (예시)",
    },
    exclusions: ["고의적 범죄행위", "개인적 이익 추구", "보험계약 이전 사실", "벌금 및 과태료", "환경오염 관련 손해"],
    process: [
      "회사 현황 및 임원 정보 확인",
      "가입설문서 및 재무제표 검토",
      "위험도 평가 및 보험료 산출",
      "임원 동의서 및 서류 준비",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "법인등기부등본",
      "최근 3년간 재무제표",
      "임원 현황 및 이력서",
      "정관 및 주주명부",
    ],
  },
  "fire-insurance": {
    name: "화재보험",
    category: "전업종",
    description: "화재, 폭발, 자연재해로 인한 손해를 보상하는 보험",
    shortDesc: "사업장 화재 및 자연재해로부터 재산을 보호",
    coverageAmount: "가입금액 범위 내",
    features: [
      "화재, 폭발로 인한 건물 및 동산 손해",
      "자연재해(태풍, 홍수 등) 손해 보상",
      "영업손실 및 추가비용 보상",
      "임시거주비 및 임시사무소 비용",
      "잔존물 제거비용 지원",
    ],
    coverage: {
      building: "건물: 가입금액 범위 내",
      contents: "동산: 가입금액 범위 내",
      business: "영업손실: 가입금액 범위 내",
      additional: "추가비용: 가입금액 범위 내",
    },
    exclusions: [
      "전쟁, 내란, 테러",
      "핵위험",
      "지진, 분화, 해일 (특약 가입시 보장)",
      "고의 또는 중과실",
      "정상적인 마모, 부식",
    ],
    process: [
      "건물 및 동산 가액 평가",
      "가입설문서 및 현장조사",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "건축물대장 또는 임대차계약서",
      "건물 및 동산 명세서",
      "소방시설 현황",
      "실사사진 (건물 외부 및 내부)",
      "기존 보험증권 (갱신시)",
    ],
  },
  "workers-compensation": {
    name: "근재보험",
    category: "전업종",
    description: "업무상 재해로 인한 근로자의 손해를 보상하는 보험",
    shortDesc: "산업재해 및 직업병으로부터 근로자를 보호",
    coverageAmount: "업종별 차등 적용 (예시)",
    features: [
      "업무상 사고로 인한 사망, 후유장해 보상",
      "업무상 질병 및 직업병 보상",
      "요양급여 및 휴업급여 지원",
      "장해급여 및 유족급여 지원",
      "재활급여 및 장의비 지원",
    ],
    coverage: {
      death: "사망급여: 평균임금 × 1,300일분 (예시)",
      disability: "장해급여: 장해등급별 차등 지급 (예시)",
      medical: "요양급여: 실비 전액 (예시)",
      rest: "휴업급여: 평균임금의 70% (예시)",
    },
    exclusions: [
      "고의적 자해행위",
      "정당한 이유 없는 요양지시 위반",
      "사업주의 고의, 중과실",
      "천재지변 (특별한 사정이 있는 경우 제외)",
      "업무와 무관한 사고",
    ],
    process: [
      "사업장 현황 및 근로자 수 확인",
      "가입설문서 및 임금대장 제출",
      "업종별 요율 적용",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "근로자 명부",
      "임금대장",
      "안전보건관리 현황",
      "기존 보험증권 (갱신시)",
    ],
  },
  "commercial-liability": {
    name: "영업배상책임보험",
    category: "전업종",
    description: "영업활동 중 제3자에게 입힌 손해를 보상하는 보험",
    shortDesc: "사업 운영 중 발생하는 배상책임을 종합 보장",
    coverageAmount: "10억원 (예시)",
    features: [
      "시설의 결함으로 인한 제3자 피해",
      "업무수행 중 발생한 사고",
      "생산물로 인한 손해 (제조물책임 제외)",
      "광고로 인한 인격권 침해",
      "법적 방어비용 지원",
    ],
    coverage: {
      bodily: "신체피해: 1사고당 5억원 (예시)",
      property: "재물피해: 1사고당 3억원 (예시)",
      personal: "인격권침해: 1사고당 1억원 (예시)",
      legal: "법적방어비용: 1사고당 5천만원 (예시)",
    },
    exclusions: [
      "고의 또는 범죄행위",
      "전쟁, 내란, 테러",
      "핵위험",
      "환경오염 (특약 가입시 보장)",
      "전문업무 수행 중 과실",
    ],
    process: [
      "사업장 현황 및 위험요소 파악",
      "가입설문서 작성 및 제출",
      "현장조사 (필요시)",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "사업장 평면도",
      "안전관리 현황",
      "기존 사고 이력",
      "기존 보험증권 (갱신시)",
    ],
  },
  "professional-liability": {
    name: "전문인배상책임보험",
    category: "서비스업",
    description: "전문업무 수행 중 과실로 인한 손해를 보장하는 보험",
    shortDesc: "전문 서비스 제공 중 발생하는 배상책임 보장",
    coverageAmount: "20억원 (예시)",
    features: [
      "전문업무 수행 중 과실로 인한 손해",
      "설계, 감리, 컨설팅 오류",
      "의료, 법무, 회계 업무 과실",
      "정보제공 오류로 인한 손해",
      "법적 방어비용 지원",
    ],
    coverage: {
      professional: "전문업무과실: 1사고당 10억원 (예시)",
      information: "정보제공오류: 1사고당 5억원 (예시)",
      document: "문서분실: 1사고당 1억원 (예시)",
      legal: "법적방어비용: 1사고당 2억원 (예시)",
    },
    exclusions: ["고의적 위법행위", "범죄행위", "계약위반 (과실 제외)", "보수 미지급", "명예훼손 (특약 가입시 보장)"],
    process: [
      "전문업무 분야 및 경력 확인",
      "가입설문서 및 자격증 제출",
      "과거 사고 이력 조사",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "전문자격증 사본",
      "업무 포트폴리오",
      "과거 사고 이력서",
      "기존 보험증권 (갱신시)",
    ],
  },
  "group-accident": {
    name: "단체상해보험",
    category: "전업종",
    description: "임직원의 상해사고로 인한 손해를 보상하는 보험",
    shortDesc: "업무 중 및 일상생활 중 상해사고를 보장",
    coverageAmount: "1인당 1억원 (예시)",
    features: [
      "업무 중 상해사고 보상",
      "출퇴근 중 상해사고 보상",
      "일상생활 중 상해사고 보상 (특약)",
      "상해후유장해 및 상해사망 보상",
      "상해의료비 및 입원일당 지원",
    ],
    coverage: {
      death: "상해사망: 1인당 1억원 (예시)",
      disability: "상해후유장해: 장해율에 따라 차등 지급 (예시)",
      medical: "상해의료비: 1인당 500만원 (예시)",
      hospital: "입원일당: 1일 5만원 (예시)",
    },
    exclusions: ["고의적 자해행위", "범죄행위 중 사고", "음주운전 중 사고", "질병으로 인한 사고", "전쟁, 내란, 테러"],
    process: [
      "가입 대상자 명단 작성",
      "가입설문서 및 건강상태 확인",
      "보험료 산출",
      "단체계약 체결",
      "가입증명서 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "가입 대상자 명단",
      "건강상태 고지서",
      "급여대장",
      "기존 보험증권 (갱신시)",
    ],
  },
  "medical-malpractice": {
    name: "의사및병원배상책임보험",
    category: "의료업",
    description: "의료진의 의료행위로 인한 배상책임을 보장하는 보험",
    shortDesc: "의료사고 및 의료과실로 인한 배상책임과 법적 비용을 보장",
    coverageAmount: "10억원 (예시)",
    features: [
      "의료사고로 인한 손해배상책임",
      "의료진의 과실 또는 실수로 인한 피해",
      "응급의료에 관한 법률 관련 보장",
      "의료분쟁조정 및 소송비용 지원",
      "위기관리 및 평판회복 비용",
    ],
    coverage: {
      malpractice: "의료사고 배상: 1사고당 5억원 (예시)",
      emergency: "응급의료 관련: 1사고당 3억원 (예시)",
      legal: "법적방어비용: 1사고당 1억원 (예시)",
      crisis: "위기관리비용: 1사고당 5천만원 (예시)",
    },
    exclusions: [
      "고의적인 의료사고",
      "무면허 의료행위",
      "성범죄 관련 행위",
      "음주 또는 약물상태에서의 의료행위",
      "미용성형 관련 사고 (특약 가입시 보장)",
    ],
    process: [
      "의료기관 현황 및 진료과목 확인",
      "가입설문서 및 의료진 정보 제출",
      "과거 의료분쟁 이력 조사",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 또는 의료기관개설허가증",
      "의료진 면허증 사본",
      "진료과목 현황",
      "의료분쟁 이력서",
      "의료배상보험 가입현황 (기존)",
    ],
  },
  "privacy-protection": {
    name: "개인정보보호배상책임보험",
    category: "전업종",
    description: "개인정보 유출 및 오남용으로 인한 손해를 보장하는 보험",
    shortDesc: "개인정보보호법 위반으로 인한 배상책임과 관련 비용을 보장",
    coverageAmount: "10억원 (예시)",
    features: [
      "개인정보 유출로 인한 손해배상",
      "개인정보보호법 위반 과징금 보장",
      "유출 대응 및 신용회복 비용",
      "법적 방어비용 및 소송비용",
      "시스템 복구 및 보안강화 비용",
    ],
    coverage: {
      breach: "개인정보유출: 1사고당 5억원 (예시)",
      fine: "과징금: 1사고당 3억원 (예시)",
      response: "유출대응비용: 1사고당 1억원 (예시)",
      legal: "법적방어비용: 1사고당 1억원 (예시)",
    },
    exclusions: [
      "고의적인 개인정보 유출",
      "내부자의 고의적 행위",
      "시스템 업그레이드 비용",
      "기존 보안 취약점으로 인한 손해",
      "전쟁, 테러로 인한 사이버 공격",
    ],
    process: [
      "개인정보 처리현황 파악",
      "보안관리 체계 점검",
      "가입설문서 및 관련 서류 제출",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "개인정보처리업 신고증명서 (해당시)",
      "개인정보 처리방침",
      "정보보호 관리체계 현황",
      "개인정보 영향평가서 (해당시)",
      "기존 보험증권 (갱신시)",
    ],
  },
  "construction-insurance": {
    name: "건설공사보험",
    category: "건설업",
    description: "건설공사 중 발생하는 모든 위험을 보장하는 보험",
    shortDesc: "공사 중 물적 손해와 배상책임을 종합 보장",
    coverageAmount: "공사금액 대비 (예시)",
    features: [
      "공사 중 물적 손해 보상",
      "제3자 배상책임 보장",
      "기성고 및 자재 보장",
      "설계오류로 인한 손해",
      "천재지변으로 인한 공사 중단",
    ],
    coverage: {
      construction: "공사물: 공사금액 100% (예시)",
      thirdparty: "제3자배상: 1사고당 10억원 (예시)",
      materials: "자재/장비: 5억원 (예시)",
      design: "설계오류: 1억원 (예시)",
    },
    exclusions: [
      "설계 또는 재료의 하자",
      "기계적 또는 전기적 사고",
      "통상적인 마모, 부식",
      "전쟁, 내란, 테러",
      "핵위험",
    ],
    process: [
      "공사개요 및 공사금액 확인",
      "설계도서 및 시방서 검토",
      "현장조사 및 위험평가",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "공사계약서 사본",
      "설계도서 및 시방서",
      "건축허가증 또는 신고증",
      "시공사 현황 및 경력",
      "기존 보험증권 (갱신시)",
    ],
  },
  "construction-equipment": {
    name: "건설기계보험",
    category: "건설업",
    description: "건설장비 및 기계의 손해를 보상하는 보험",
    shortDesc: "굴삭기, 크레인 등 건설장비의 물적 손해를 보장",
    coverageAmount: "장비별 시가 (예시)",
    features: [
      "충돌, 전복, 화재 등으로 인한 손해",
      "도난 및 강탈 보장",
      "운송 중 사고 보상",
      "제3자 배상책임 보장",
      "잔존물 제거비용",
    ],
    coverage: {
      equipment: "장비손해: 시가 100% (예시)",
      theft: "도난: 시가 100% (예시)",
      transport: "운송중사고: 시가 100% (예시)",
      liability: "배상책임: 1사고당 3억원 (예시)",
    },
    exclusions: [
      "통상적인 마모 및 부식",
      "기계적 또는 전기적 고장",
      "운전미숙으로 인한 사고",
      "무면허 운전 중 사고",
      "전쟁, 내란, 테러",
    ],
    process: [
      "보유 건설기계 현황 조사",
      "장비별 시가 평가",
      "가입설문서 작성",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "건설기계 등록증",
      "장비별 사진 및 명세서",
      "시가평가서 (고액 장비)",
      "운전자 면허현황",
      "기존 보험증권 (해당시)",
    ],
  },
  "theft-insurance": {
    name: "도난보험",
    category: "유통업/서비스업",
    description: "도난, 강도 등으로 인한 재산상의 손해를 보상하는 보험",
    shortDesc: "상품, 현금, 유가증권 등의 도난 피해를 보장",
    coverageAmount: "보험가액 범위 내 (예시)",
    features: [
      "상품 및 재고 도난 보상",
      "현금 및 유가증권 도난",
      "강도 및 절도 사고 보장",
      "금고파괴 손해 보상",
      "운송 중 도난 보장",
    ],
    coverage: {
      merchandise: "상품도난: 5억원 (예시)",
      cash: "현금도난: 1억원 (예시)",
      safe: "금고파괴: 5천만원 (예시)",
      transport: "운송중도난: 1억원 (예시)",
    },
    exclusions: ["내부자의 횡령 및 배임", "장부상의 손해", "간접손해", "전쟁, 내란, 테러", "지진, 화산폭발, 해일"],
    process: ["보관 재산 현황 파악", "보안시설 점검", "가입설문서 작성", "위험도 평가 및 보험료 산출", "보험계약 체결"],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "재고자산 현황",
      "보안시설 설치현황",
      "과거 도난 사고 이력",
      "기존 보험증권 (갱신시)",
    ],
  },
  "school-management-liability": {
    name: "학교경영자배상책임보험",
    category: "교육업",
    description: "학교 경영 중 발생하는 교육시설 안전사고 및 배상책임을 보장하는 보험",
    shortDesc: "교육시설 안전사고, 학생·교직원 사고, 시설 결함으로 인한 배상책임 종합 보장",
    coverageAmount: "가입금액 범위 내",
    features: [
      "교육시설 안전사고(재난 및 시설 훼손·결함) 배상",
      "어린이놀이시설 및 승강기 사고 보장",
      "학생 및 교직원 신체 손해 보상",
      "화재, 폭발, 붕괴, 자연재해로 인한 손해",
      "교육활동 중 제3자 법률상 배상책임",
    ],
    coverage: {
      facility: "교육시설 안전사고: 가입금액 범위 내",
      bodily: "신체손해: 사망·장애는 실손해액, 부상은 치료 실비",
      liability: "배상책임: 가입금액 범위 내 (법률상 배상책임액)",
      disaster: "재난 및 감염사고: 가입금액 범위 내",
    },
    exclusions: ["체벌로 인한 사고", "성폭력 등 고의적 범죄행위", "학교폭력 (가해학생)", "전쟁, 내란, 테러", "핵위험"],
    process: [
      "교육기관 현황 및 시설 조사",
      "안전관리 체계 점검",
      "가입설문서 및 시설 명세서 제출",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "교육기관 설립인가서 또는 사업자등록증",
      "학생 및 교직원 현황",
      "교육시설 안전점검 결과서",
      "안전관리 규정",
      "기존 보험증권 (갱신시)",
    ],
  },
  "cargo-insurance": {
    name: "운송보험",
    category: "운송업",
    description: "운송 중인 화물의 손해를 보장하는 보험",
    shortDesc: "육상, 해상, 항공 운송 중 화물 손해를 보장",
    coverageAmount: "화물가액 범위 내 (예시)",
    features: [
      "운송 중 화물 손해 보상",
      "하역 작업 중 손해",
      "운송지연으로 인한 손해",
      "부분손해 및 전손 보장",
      "특수화물 맞춤 보장",
    ],
    coverage: {
      cargo: "화물손해: 화물가액 100% (예시)",
      loading: "하역손해: 화물가액 100% (예시)",
      delay: "운송지연: 화물가액 10% (예시)",
      special: "특수화물: 별도 약정 (예시)",
    },
    exclusions: ["고유의 성질로 인한 손해", "포장 불완전", "운송인의 고의, 중과실", "전쟁, 파업, 소요", "핵위험"],
    process: ["운송 화물 및 경로 확인", "운송수단 및 방법 점검", "가입설문서 작성", "보험료 산출", "보험계약 체결"],
    documents: [
      "가입설문서 (필수)",
      "운송업 허가증",
      "화물 명세서",
      "운송 계약서",
      "과거 사고 이력",
      "기존 보험증권 (갱신시)",
    ],
  },
  "auto-insurance": {
    name: "자동차보험",
    category: "운송업/전업종",
    description: "영업용 차량의 사고로 인한 손해를 보장하는 보험",
    shortDesc: "영업용 차량 운행 중 발생하는 사고를 종합 보장",
    coverageAmount: "무한 (대인), 20억원 (대물) (예시)",
    features: [
      "대인배상 무한 보장",
      "대물배상 20억원 한도",
      "자기신체사고 및 무보험차상해",
      "자기차량손해 보장",
      "영업용 특약 보장",
    ],
    coverage: {
      bodily: "대인배상: 무한 (예시)",
      property: "대물배상: 20억원 (예시)",
      personal: "자기신체사고: 1.5억원 (예시)",
      vehicle: "자기차량: 시가 100% (예시)",
    },
    exclusions: ["무면허 운전", "음주 또는 약물 운전", "고의사고", "영업구역 외 운행", "전쟁, 내란, 테러"],
    process: ["차량 현황 및 용도 확인", "운전자 정보 수집", "과거 사고 이력 조사", "보험료 산출", "보험계약 체결"],
    documents: [
      "가입설문서 (필수)",
      "자동차등록증",
      "운전면허증 사본",
      "영업허가증 (해당시)",
      "과거 사고 이력",
      "기존 보험증권 (갱신시)",
    ],
  },
  "marine-cargo-insurance": {
    name: "적하보험",
    category: "운송업",
    description: "수출입 화물의 운송 중 발생한 우연한 사고로 인한 손해를 보상하는 보험",
    shortDesc: "해상, 항공, 육상 운송 중 화물 손해를 종합 보장",
    coverageAmount: "화물가액 범위 내 (예시)",
    features: [
      "전위험담보(ICC A) - 포괄적 보장",
      "분손담보(ICC B/C) - 열거된 위험 보장",
      "해상, 항공, 육상 운송 전 구간 보장",
      "전쟁 및 동맹파업 특약 가입 가능",
      "수출입 화물 및 국내연안 운송화물 보장",
    ],
    coverage: {
      iccA: "ICC(A) 전위험담보: 면책사항 제외 모든 손해 보상 (예시)",
      iccB: "ICC(B) 분손담보: 열거된 위험으로 인한 손해 보상 (예시)",
      iccC: "ICC(C) 분손담보: 주요 위험으로 인한 손해 보상 (예시)",
      war: "전쟁약관: 전쟁, 혁명, 반란 등 특약 가입 시 보장 (예시)",
    },
    exclusions: [
      "피보험자의 고의적 행위",
      "통상적으로 발생되는 부족손해 및 자연소모",
      "목적물 고유의 하자",
      "항해의 지연으로 인한 손해",
      "운송관계인의 채무 불이행",
      "원자력 또는 방사능으로 인한 손실",
      "전쟁 및 동맹파업 (특약 가입 시 보장 가능)",
    ],
    process: [
      "화물 정보 및 운송 경로 확인",
      "가입설문서 및 화물 명세서 제출",
      "ICC 조건 선택 (A/B/C)",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "화물 명세서 및 Invoice",
      "선하증권(B/L) 또는 항공화물운송장(AWB)",
      "무역계약서 (해당시)",
      "기존 보험증권 (갱신시)",
    ],
  },
  "property-package-insurance": {
    name: "재산종합보험",
    category: "전업종",
    description: "화재보험, 기계보험, 기업휴지보험, 배상책임보험을 하나의 증권으로 통합한 종합보험",
    shortDesc: "중·대형 사업장의 다양한 위험을 동시 보장하는 맞춤형 종합보험",
    coverageAmount: "가입금액 범위 내",
    features: [
      "화재, 기계, 휴지, 배상책임 4개 부문 통합",
      "여러 위험 동시 보장으로 보험료 할인",
      "연 1회 보험가입업무로 편리한 관리",
      "맞춤형 보장조건 선택 가능",
      "중·대형 사업장 특화 설계",
    ],
    coverage: {
      property: "재산종합위험: 가입금액 범위 내 (화재, 폭발, 풍수재해, 지진, 도난 등)",
      machinery: "기계위험: 가입금액 범위 내 (기계적/전기적 위험, 파손 손해)",
      business: "기업휴지위험: 가입금액 범위 내 (조업중단으로 인한 상실이익)",
      liability: "배상책임위험: 가입금액 범위 내 (제3자 신체/재물 손해 배상)",
    },
    exclusions: ["전쟁, 내란, 테러", "핵위험", "정상적인 마모, 부식", "고의 또는 중과실", "일부 면책위험 (약관 참조)"],
    process: [
      "사업장 현황 및 위험 평가",
      "필요 보장 부문 선택 (화재/기계/휴지/배상)",
      "가입설문서 및 현장조사",
      "보험료 산출 및 계약 체결",
      "통합 보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "건물 및 기계설비 명세서",
      "재무제표 (기업휴지 가입시)",
      "소방 및 안전시설 현황",
      "실사사진 (건물 외부 및 내부, 기계설비)",
      "기존 보험증권 (갱신시)",
    ],
  },
  "erection-insurance": {
    name: "조립보험",
    category: "건설업",
    description: "기계 및 설비의 조립, 설치 공사 중 발생하는 모든 위험을 보장하는 보험",
    shortDesc: "플랜트, 기계설비 조립 중 물적 손해와 배상책임을 종합 보장",
    coverageAmount: "공사금액 대비 (예시)",
    features: [
      "조립 및 설치 중 물적 손해 보상",
      "시운전 기간 보장 (특약)",
      "제3자 배상책임 보장",
      "기존 재산 손해 보장",
      "주변 공사물 손해 보장",
    ],
    coverage: {
      erection: "조립물: 공사금액 100% (예시)",
      testing: "시운전: 특약 가입 시 보장 (예시)",
      thirdparty: "제3자배상: 1사고당 10억원 (예시)",
      existing: "기존재산: 5억원 (예시)",
    },
    exclusions: [
      "설계 또는 재료의 하자",
      "기계적 또는 전기적 고장",
      "통상적인 마모, 부식",
      "전쟁, 내란, 테러",
      "핵위험",
    ],
    process: [
      "조립공사 개요 및 공사금액 확인",
      "설계도서 및 시방서 검토",
      "현장조사 및 위험평가",
      "시운전 특약 필요 여부 확인",
      "보험료 산출 및 계약 체결",
    ],
    documents: [
      "가입설문서 (필수)",
      "공사계약서 사본",
      "설계도서 및 시방서",
      "기계설비 명세서",
      "시공사 현황 및 경력",
      "기존 보험증권 (해당시)",
    ],
  },
  "completed-civil-works-insurance": {
    name: "완성토목공사물보험(CCAR)",
    category: "건설업",
    description:
      "완성된 토목공사물의 관리·운영 중 우연하고 급격하게 발생한 사고로 인한 손해를 포괄적으로 보장하는 보험",
    shortDesc: "철도, 도로, 터널, 교량 등 완공된 토목시설물의 물적 손해와 배상책임을 종합 보장",
    coverageAmount: "가입금액 범위 내",
    features: [
      "포괄담보 방식(All Risks) - 화재, 낙뢰, 폭발, 자연재해 등",
      "제3자 재물손해 및 신체장해 배상책임",
      "영업중단으로 인한 상실수익액 보상",
      "대규모 토목시설물 특화 설계",
      "자연재해 위험이 높은 시설물에 최적화",
    ],
    coverage: {
      property: "물적손해: 가입금액 범위 내 (화재, 낙뢰, 폭발, 충돌, 자연재해 등)",
      liability: "배상책임: 가입금액 범위 내 (제3자 재물손해 및 신체장해)",
      business: "상실수익액: 가입금액 범위 내 (영업중단으로 인한 이익 상실)",
      additional: "추가비용: 가입금액 범위 내 (잔존물 제거, 긴급복구 등)",
    },
    exclusions: [
      "전쟁 및 이와 유사한 사태, 파업, 폭동, 소요",
      "핵반응, 핵방사, 방사능 오염",
      "피보험자 또는 그 대리인의 고의적 행위",
      "고유의 결함, 마모, 점진적 악화",
      "수리 또는 관리를 게을리 함으로써 발생하거나 악화된 손해",
      "결과적 손해나 손실",
    ],
    process: [
      "토목공사물 상세명세서 및 공사개요 확인",
      "설계도면 및 위험조사보고서 검토",
      "가입설문서 및 도급계약서 제출",
      "위험도 평가 및 보험료 산출",
      "보험계약 체결 및 증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "보험목적물의 상세명세서",
      "도급계약서 및 공사일정표",
      "공사개요 및 설계도면",
      "위험조사보고서",
      "손익계산서 (영업중단 보장 시)",
    ],
  },
  "drone-insurance": {
    name: "드론보험",
    category: "전업종",
    description: "드론(무인항공기) 운용 중 발생하는 모든 위험을 보장하는 보험",
    shortDesc: "드론 기체 손해와 제3자 배상책임을 종합 보장",
    coverageAmount: "5억원 (예시)",
    features: [
      "드론 기체 손해 보상 (충돌, 추락, 침수 등)",
      "제3자 재물 손해 및 신체 피해 배상",
      "조종자 상해사고 보장",
      "영상 촬영물 손해 보상",
      "법적 방어비용 지원",
    ],
    coverage: {
      hull: "기체손해: 시가 100% (예시)",
      liability: "제3자배상: 1사고당 3억원 (예시)",
      pilot: "조종자상해: 5천만원 (예시)",
      footage: "영상물손해: 1천만원 (예시)",
    },
    exclusions: [
      "고의적 사고",
      "무면허 또는 무자격 조종",
      "비행금지구역 비행",
      "전쟁, 내란, 테러",
      "정상적인 마모, 부식",
    ],
    process: [
      "드론 기종 및 용도 확인",
      "조종자 자격증 확인",
      "가입설문서 작성",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "드론 등록증 또는 신고증명서",
      "조종자 자격증명",
      "드론 사양서 및 사진",
      "비행 계획서 (해당시)",
    ],
  },
  "medical-device-liability": {
    name: "의료기기배상책임보험",
    category: "제조업/의료업",
    description: "의료기기법 시행령 제12조의5, 제12조의6에 따른 의료기기 제조·수입업자 필수 가입 보험",
    shortDesc: "의료기기 결함·오작동으로 인한 피해를 보상하는 의무보험",
    coverageAmount: "가입대상: 인체이식형 의료기기 제조 또는 수입업체",
    features: [
      "의료기기 결함·오작동으로 인한 신체피해 법정 보상",
      "사망 1인당 1억5천만원, 부상 1인당 3천만원, 후유장애 1인당 1억5천만원",
      "시행령 상해는 1인당 한도만 명시, 사고건 및 총 한도는 실손보상한도액 30억원으로 사실상 가이드라인 제시",
      "보험사 인수허락 고려 최대 가입금액 실손해액 최대 30억원까지 가입가능",
      "가입대상: 미기입일 경우(1차), 판매금지 3개월(2차), 6개월(3차), 판매금지(4차)",
      "보험가입보고: 보험사는 보험가입사실을 식약처에 입력",
      "가입유예기간: 시행일로부터 6개월(23년 01월 21까지)",
    ],
    coverage: {
      death: "사망: 1인당 1억5천만원 (법정)",
      injury: "부상: 1인당 3천만원 (법정)",
      disability: "후유장애: 1인당 1억5천만원 (법정)",
      perAccident: "1사고당: 실손보상한도액 30억원 가이드라인",
      aggregate: "총 보상한도: 실손보상한도액 30억원 가이드라인",
      actual: "실손해액: 최대 30억원까지 가입 가능 (보험사 인수 시)",
    },
    exclusions: [
      "고의 또는 중과실",
      "제품 보증 위반",
      "식약처 미승인 제품",
      "정상적인 사용범위를 벗어난 경우",
      "전쟁, 내란, 테러",
    ],
    process: [
      "의료기기 품목 및 등급 확인 (인체이식형 여부)",
      "가입설문서 및 식약처 인허가 서류 제출",
      "의료기기법 시행령 기준 확인 (제12조의5, 제12조의6)",
      "보험료 산출 및 계약 체결",
      "보험증권 발급 및 식약처 자동 보고",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "의료기기 제조·수입 허가증",
      "의료기기 품목허가증 또는 신고증",
      "의료기기 명세서 및 사양서",
      "기존 보험증권 (갱신시)",
    ],
  },
  "movable-property-insurance": {
    name: "동산종합보험",
    category: "전업종",
    description:
      "개인 또는 기업의 동산을 보장의 목적으로 하며, 화재 뿐만 아니라 다양한 위험(도난, 파손, 폭발 등)에 대해 포괄적으로 담보하는 종합보험",
    shortDesc: "사업장 내 동산의 화재, 도난, 파손 등 포괄적 위험을 보장",
    coverageAmount: "가입금액 범위 내",
    features: [
      "공장의 재고자산(원·부재료, 반완성품, 제품)",
      "공장의 리스기계, 병원의 의료기기, 비품",
      "정전, 파손, 폭발 등 다양한 위험 담보",
      "보험 가입하는 대상의 건물 또는 위험 보장",
      "중장비 등 기업의 모든 동산 보장 가능",
    ],
    coverage: {
      inventory: "재고자산: 가입금액 범위 내 (원재료, 제품 등)",
      equipment: "기계/비품: 가입금액 범위 내 (리스기계, 의료기기 등)",
      risks: "포괄담보: 화재, 낙뢰, 폭발, 도난, 파손 등",
      additional: "추가담보: 보험증권에 명시된 위험 전체",
    },
    exclusions: [
      "부분균열 설정, 조건확인 [필요서류 안내]",
      "각 보험사별 보험료 산출 및 안내 [보험 인수에 관한 언더라이팅 U/W 작업진행]",
      "부분청약 및 보험료 납입",
      "보험증권(보험가입확인서)발급",
    ],
    process: [
      "보험목적물 소재지 확인",
      "건물구조(공장 부속건물 및 방화벽 유무 등) 및 동산 상세 파악",
      "영위하는 업종 및 최종생산물",
      "보험 가입하는 대상의 건물이 아닌 경우 수 있는 곳의 점유 형태",
      "중장비 또는 기업의 모든 동산이 보험대상일 경우 설치/보관장소 등",
    ],
    documents: [
      "가입설문서 (필수)",
      "사업자등록증 사본",
      "재고자산 및 동산 목록",
      "건물 점유 관계 서류 (해당시)",
      "기계/설비 사양서 및 가액 증빙",
      "실사사진 (해당 동산 및 보관장소)",
    ],
  },
  "event-organizer-liability": {
    name: "행사주최자배상책임보험",
    category: "전업종",
    description:
      "행사주최자가 행사지역 내에 행사기간 중에 발생한 사고로 인하여 피해자의 신체나 재물에 손해가 발생하여 부담해야 할 법률상의 배상책임을 보상",
    shortDesc: "행사 개최 중 발생하는 제3자 신체·재물 손해 및 배상책임을 종합 보장",
    coverageAmount: "1사고당 5억원 (예시)",
    features: [
      "제3자의 신체에 끼친 손해에 대한 대인배상",
      "제3자의 재물에 끼친 손해에 대한 대물배상",
      "치료비특약 - 행사 관리하는 시설에서 발생한 신체장해에 대한 치료비",
      "생산물배상특약 - 행사 중 보험증권 상 기재된 생산물(음식물)로 인한 발생한 배상책임",
      "시설 결함으로 인한 제3자 피해 보상",
    ],
    coverage: {
      bodily: "대인배상: 제3자의 신체에 끼친 손해에 대한 배상책임",
      property: "대물배상: 제3자의 재물에 끼친 손해에 대한 배상책임",
      treatment: "치료비특약: 행사 관리 시설의 신체장해 치료비 (선택특약)",
      product: "생산물배상특약: 행사 중 보험증권 장 기재된 생산물(음식물)로 인한 배상책임 (선택특약)",
    },
    exclusions: [
      "피보험자가 합법으로 관리하는 시설 외의 우연한 사고로 인하여 발생한 법률상 배상책임",
      "의료기 하자 또는 위험한 업종 및 최종생산물 등 높은 곳에서 시설/설치로 인한 경우",
      "사망 부상 특약 보험료 적용",
      "부주의 또는 명령규정 위반 전부 또는 경우 모든 시상자(은식물)로 인하여 발생한 배상책임의 배상",
    ],
    process: [
      "행사 개요 및 기간 확인",
      "행사 장소 및 참가 예상 인원 파악",
      "행사 내용 및 위험 요소 평가",
      "보험료 산출 및 계약 체결",
      "보험증권 발급",
    ],
    documents: [
      "가입설문서 (필수)",
      "행사 기획서 또는 개요서",
      "행사 장소 정보 (주소, 규모)",
      "예상 참가 인원 및 기간",
      "음식 제공 여부 및 메뉴 (해당시)",
      "행사장 평면도 (해당시)",
    ],
  },
}

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = insuranceProducts[params.slug as keyof typeof insuranceProducts]

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">상품을 찾을 수 없습니다</h1>
          <Link href="/">
            <Button>홈으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
            <span className="text-gray-600">홈으로</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">기업보험플러스</span>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Phone className="h-4 w-4 mr-2" />
            상담신청
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Product Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="outline">{product.category}</Badge>
              <Badge className="bg-blue-100 text-blue-800">추천상품</Badge>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{product.description}</p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold">보장한도</p>
                  <p className="text-2xl font-bold text-blue-600">{product.coverageAmount}</p>
                  <p className="text-sm text-gray-500 mt-1">* 보장한도는 조정 가능합니다</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="font-semibold">가입대상</p>
                  <p className="text-lg font-semibold text-purple-600">{product.category}</p>
                  <p className="text-sm text-gray-500 mt-1">업종별 맞춤 설계</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/inquiry">무료 견적 문의</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/inquiry">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  전문가 상담
                </Link>
              </Button>
            </div>
          </div>

          {/* Product Details */}
          <Tabs defaultValue="features" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="features">주요특징</TabsTrigger>
              <TabsTrigger value="coverage">보장내용</TabsTrigger>
              <TabsTrigger value="exclusions">면책사항</TabsTrigger>
              <TabsTrigger value="process">가입절차</TabsTrigger>
              <TabsTrigger value="documents">필요서류</TabsTrigger>
            </TabsList>

            <TabsContent value="features">
              <Card>
                <CardHeader>
                  <CardTitle>주요 특징 및 보장내용</CardTitle>
                  <CardDescription>{product.name}의 핵심 보장내용을 확인하세요</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">주요 특징</h3>
                      <ul className="space-y-3">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-4 text-blue-900">궁금한 점이 있으신가요?</h3>
                      <p className="text-blue-800 mb-4">
                        보험 상품에 대해 더 자세히 알고 싶으시거나 궁금한 점이 있으시면 문의게시판을 적극 활용해주세요!
                      </p>
                      <Button variant="outline" className="bg-white" asChild>
                        <Link href="/inquiry">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          문의게시판 바로가기
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="coverage">
              <Card>
                <CardHeader>
                  <CardTitle>세부 보장내용</CardTitle>
                  <CardDescription>구체적인 보장한도와 보상범위를 확인하세요 (모든 금액은 예시입니다)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(product.coverage).map(([key, value]) => (
                      <div key={key} className="border rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {key === "bodily" && "신체피해"}
                          {key === "property" && "재물피해"}
                          {key === "recall" && "제품회수비용"}
                          {key === "legal" && "법적방어비용"}
                          {key === "privacy" && "개인정보유출"}
                          {key === "system" && "시스템복구"}
                          {key === "business" && "영업중단"}
                          {key === "individual" && "임원개인"}
                          {key === "company" && "회사배상"}
                          {key === "investigation" && "조사비용"}
                          {key === "crisis" && "위기관리"}
                          {key === "building" && "건물"}
                          {key === "contents" && "동산"}
                          {key === "additional" && "추가비용"}
                          {key === "death" && "사망급여"}
                          {key === "disability" && "장해급여"}
                          {key === "medical" && "의료비"}
                          {key === "rest" && "휴업급여"}
                          {key === "hospital" && "입원일당"}
                          {key === "professional" && "전문업무과실"}
                          {key === "information" && "정보제공오류"}
                          {key === "document" && "문서분실"}
                          {key === "personal" && "인격권침해"}
                          {key === "damages" && "손해배상"}
                          {key === "fine" && "과징금/벌금"}
                          {key === "malpractice" && "의료사고배상"}
                          {key === "emergency" && "응급의료관련"}
                          {key === "breach" && "개인정보유출"}
                          {key === "response" && "유출대응비용"}
                          {key === "construction" && "공사물"}
                          {key === "thirdparty" && "제3자배상"}
                          {key === "materials" && "자재/장비"}
                          {key === "design" && "설계오류"}
                          {key === "equipment" && "장비손해"}
                          {key === "theft" && "도난"}
                          {key === "transport" && "운송중사고"}
                          {key === "liability" && "배상책임"}
                          {key === "merchandise" && "상품도난"}
                          {key === "cash" && "현금도난"}
                          {key === "safe" && "금고파괴"}
                          {key === "student" && "학생사고"}
                          {key === "activity" && "교육활동"}
                          {key === "food" && "급식사고"}
                          {key === "facility" && "시설결함"}
                          {key === "cargo" && "화물손해"}
                          {key === "loading" && "하역손해"}
                          {key === "delay" && "운송지연"}
                          {key === "special" && "특수화물"}
                          {key === "vehicle" && "자기차량"}
                          {key === "hull" && "기체손해"}
                          {key === "pilot" && "조종자상해"}
                          {key === "footage" && "영상물손해"}
                          {key === "injury" && "부상"}
                        </h4>
                        <p className="text-gray-600">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      ※ 상기 보장한도는 예시이며, 실제 가입 시 고객의 요구사항에 따라 자유롭게 조정 가능합니다.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exclusions">
              <Card>
                <CardHeader>
                  <CardTitle>면책사항</CardTitle>
                  <CardDescription>보험금이 지급되지 않는 경우를 미리 확인하세요</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                      <h3 className="text-lg font-semibold text-red-900">주요 면책사항</h3>
                    </div>
                    <ul className="space-y-2">
                      {product.exclusions.map((exclusion, index) => (
                        <li key={index} className="flex items-start text-red-800">
                          <span className="mr-2">•</span>
                          <span>{exclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">
                      ※ 상기 면책사항은 주요 내용만 기재한 것이며, 자세한 내용은 약관을 참조하시기 바랍니다.
                    </p>
                    <p className="text-sm text-gray-600">
                      면책사항에 대해 궁금한 점이 있으시면{" "}
                      <Link href="/inquiry" className="text-blue-600 underline">
                        문의게시판 문의게시판
                      </Link>
                      에서 언제든지 질문해주세요.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="process">
              <Card>
                <CardHeader>
                  <CardTitle>가입절차</CardTitle>
                  <CardDescription>간단한 5단계로 보험 가입을 완료하세요</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {product.process.map((step, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900">{step}</p>
                          {index < product.process.length - 1 && <div className="w-px h-6 bg-gray-300 ml-4 mt-2"></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">빠른 가입 안내</h4>
                    <p className="text-blue-800 mb-4">
                      전화 상담을 통해 더욱 빠르고 정확한 가입이 가능합니다. 가입 절차에 대해 궁금한 점이 있으시면
                      문의게시판을 활용해주세요!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Phone className="h-4 w-4 mr-2" />
                        02-6464-3256
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href="/inquiry">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          문의게시판에서 질문하기
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    필요서류
                  </CardTitle>
                  <CardDescription>보험 가입 시 제출이 필요한 서류 목록입니다</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {product.documents.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* CTA Section */}
          <Card className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">지금 바로 무료 견적을 받아보세요!</h3>
                <p className="text-blue-100 mb-6">
                  전문가가 직접 상담해드리며, 궁금한 점은 문의게시판에서 언제든지 질문하실 수 있습니다.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/inquiry">무료 견적 신청</Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
                    asChild
                  >
                    <Link href="/inquiry">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      전문가 상담 받기
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
