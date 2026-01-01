import Link from "next/link"
import { Shield, Phone } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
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
          <Link href="/english-contract" className="text-gray-600 hover:text-blue-600 transition-colors">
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
  )
}
