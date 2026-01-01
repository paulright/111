"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Search,
  Plus,
  MessageCircle,
  Calendar,
  User,
  Eye,
  Lock,
  AlertCircle,
  Edit,
  Trash2,
  Download,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

const samplePosts = [
  {
    id: 1,
    title: "제조업 화재보험 문의드립니다",
    content:
      "저희는 플라스틱 제품을 제조하는 중소기업입니다. 공장 화재보험 가입을 검토 중인데, 어떤 상품이 적합한지 상담받고 싶습니다.",
    author: "이준호",
    company: "○○플라스틱",
    phone: "010-1234-5678",
    category: "제조업",
    status: "답변완료",
    createdAt: "2024-11-22",
    views: 45,
    hasReply: true,
    password: "1234",
    reply: {
      content: `안녕하세요. 문의해주신 내용에 대해 답변드리겠습니다.

귀하의 업종과 규모를 고려했을 때, 다음과 같은 보험 상품을 추천드립니다:
1. 화재보험 - 공장 시설 및 재고 보장
2. 일반배상책임보험 - 제3자 피해 보상
3. 근재보험 - 직원 안전 보장

자세한 견적과 상담을 원하시면 02-6464-3256으로 연락주시거나, 온라인 견적 신청을 통해 문의해주세요.

감사합니다.`,
      createdAt: "2024-11-23",
    },
    files: [
      { name: "사업자등록증.pdf", size: 123456 },
      { name: "견적서.docx", size: 789012 },
    ],
  },
  {
    id: 2,
    title: "IT회사 사이버보험 보장범위 질문",
    content: "개인정보 처리업체로 등록된 IT회사입니다. 사이버보험의 보장범위와 보험료에 대해 자세히 알고 싶습니다.",
    author: "박서연",
    company: "○○테크",
    category: "IT업",
    status: "답변대기",
    createdAt: "2024-10-15",
    views: 32,
    hasReply: false,
    password: "5678",
  },
  {
    id: 3,
    title: "건설업 근재보험 의무가입 관련",
    content: "신규 건설업체를 설립했습니다. 근재보험 의무가입 절차와 필요 서류에 대해 안내받고 싶습니다.",
    author: "김민준",
    company: "○○건설",
    category: "건설업",
    status: "답변완료",
    createdAt: "2024-09-08",
    views: 67,
    hasReply: true,
    password: "9999",
  },
  {
    id: 4,
    title: "병원 의료배상책임보험 갱신 문의",
    content: "기존 의료배상책임보험이 만료 예정입니다. 보장 내용을 확대하면서 갱신하고 싶은데 상담 가능한가요?",
    author: "최은지",
    company: "○○의원",
    category: "의료업",
    status: "답변완료",
    createdAt: "2025-01-02",
    views: 28,
    hasReply: true,
    password: "0000",
  },
  {
    id: 5,
    title: "소매업 제조물책임보험 필요성",
    content: "온라인 쇼핑몰을 운영하고 있습니다. 판매하는 제품으로 인한 사고에 대비한 보험이 필요한지 궁금합니다.",
    author: "정다은",
    company: "○○쇼핑몰",
    category: "유통업",
    status: "답변대기",
    createdAt: "2024-12-18",
    views: 19,
    hasReply: false,
    password: "1111",
  },
]

async function sendEmailNotification(formData: any) {
  try {
    const response = await fetch("/api/send-inquiry-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        company: formData.company,
        name: formData.name,
        phone: formData.phone,
        category: formData.category,
        title: formData.title,
        content: formData.content,
        createdAt: new Date().toISOString().split("T")[0],
      }),
    })

    if (!response.ok) {
      console.error("[v0] Email notification failed")
    }
  } catch (error) {
    console.error("[v0] Email notification error:", error)
  }
}

export default function InquiryBoard() {
  const [posts, setPosts] = useState(samplePosts)
  const [selectedCategory, setSelectedCategory] = useState("전체")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentView, setCurrentView] = useState<"list" | "detail" | "write" | "password">("list")
  const [selectedPost, setSelectedPost] = useState<any>(null)
  const [passwordInput, setPasswordInput] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const [formData, setFormData] = useState({
    company: "",
    name: "",
    category: "",
    phone: "",
    title: "",
    content: "",
    password: "",
  })

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "전체" || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getStatusColor = (status: string) => {
    return status === "답변완료" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
  }

  const handlePostClick = (post: any) => {
    setSelectedPost(post)
    setIsAuthenticated(false)
    setPasswordInput("")
    setPasswordError("")
    setCurrentView("password")
  }

  const handlePasswordSubmit = () => {
    if (passwordInput === "admin123" || passwordInput === selectedPost.password) {
      setIsAuthenticated(true)
      setCurrentView("detail")
      setPasswordError("")
    } else {
      setPasswordError("비밀번호가 올바르지 않습니다.")
    }
  }

  const handleFormSubmit = () => {
    if (
      !formData.company ||
      !formData.name ||
      !formData.category ||
      !formData.phone ||
      !formData.title ||
      !formData.content ||
      !formData.password
    ) {
      alert("모든 필수 항목을 입력해주세요.")
      return
    }

    if (formData.password.length < 4) {
      alert("비밀번호는 4자리 이상이어야 합니다.")
      return
    }

    const newPost = {
      id: posts.length + 1,
      title: formData.title,
      content: formData.content,
      author: formData.name,
      company: formData.company,
      phone: formData.phone,
      category: formData.category,
      status: "답변대기",
      createdAt: new Date().toISOString().split("T")[0],
      views: 0,
      hasReply: false,
      password: formData.password,
      files: uploadedFiles.map((f) => ({ name: f.name, size: f.size, url: URL.createObjectURL(f) })),
    }

    setPosts([newPost, ...posts])

    sendEmailNotification(formData)

    setFormData({
      company: "",
      name: "",
      category: "",
      phone: "",
      title: "",
      content: "",
      password: "",
    })
    setUploadedFiles([])
    setCurrentView("list")
    alert("등록 되었습니다")
  }

  const handleDeletePost = () => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      setPosts(posts.filter((p) => p.id !== selectedPost.id))
      setCurrentView("list")
      setIsAuthenticated(false)
      alert("삭제되었습니다")
    }
  }

  const handleEditPost = () => {
    setFormData({
      company: selectedPost.company,
      name: selectedPost.author,
      category: selectedPost.category,
      phone: selectedPost.phone,
      title: selectedPost.title,
      content: selectedPost.content,
      password: selectedPost.password,
    })
    setCurrentView("write")
  }

  const handleCancelEdit = () => {
    setFormData({
      company: "",
      name: "",
      category: "",
      phone: "",
      title: "",
      content: "",
      password: "",
    })
    setUploadedFiles([])
    setCurrentView("list")
  }

  const handleReplySubmit = () => {
    if (!replyContent.trim()) {
      alert("답변 내용을 입력해주세요.")
      return
    }

    const updatedPosts = posts.map((p) => {
      if (p.id === selectedPost.id) {
        return {
          ...p,
          status: "답변완료",
          hasReply: true,
          reply: {
            content: replyContent,
            createdAt: new Date().toISOString().split("T")[0],
          },
        }
      }
      return p
    })

    setPosts(updatedPosts)
    setSelectedPost({
      ...selectedPost,
      status: "답변완료",
      hasReply: true,
      reply: {
        content: replyContent,
        createdAt: new Date().toISOString().split("T")[0],
      },
    })
    setReplyContent("")
    alert("답변이 등록되었습니다")
  }

  const categories = ["전체", "제조업", "서비스업", "건설업", "의료업", "IT업", "유통업", "기타"]

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  // 비밀번호 확인 화면
  if (currentView === "password" && selectedPost) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 border-b bg-white shadow-sm">
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="font-semibold hover:bg-blue-50 hover:border-blue-300 bg-transparent"
            >
              <Home className="mr-2 h-5 w-5" />
              홈으로 돌아가기
            </Button>
          </Link>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto">
            <Button variant="ghost" onClick={() => setCurrentView("list")} className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              목록으로 돌아가기
            </Button>

            <Card>
              <CardHeader className="text-center">
                <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <CardTitle>비밀번호 확인</CardTitle>
                <CardDescription>
                  이 게시글은 작성자와 관리자만 볼 수 있습니다.
                  <br />
                  비밀번호를 입력해주세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900">{selectedPost.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedPost.author} • {selectedPost.createdAt}
                  </p>
                </div>

                <div>
                  <Input
                    type="password"
                    placeholder="비밀번호를 입력하세요"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handlePasswordSubmit()}
                  />
                </div>

                {passwordError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{passwordError}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handlePasswordSubmit} className="w-full bg-blue-600 hover:bg-blue-700">
                  확인
                </Button>

                <div className="text-center text-sm text-gray-500">
                  <p>작성 시 설정한 비밀번호를 입력하세요.</p>
                  <p className="mt-1">문의사항이 있으시면 02-6464-3256으로 연락주세요.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // 상세보기 화면
  if (currentView === "detail" && selectedPost && isAuthenticated) {
    const isAdmin = passwordInput === "admin123"
    const isAuthor = passwordInput === selectedPost.password

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 border-b bg-white shadow-sm">
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="font-semibold hover:bg-blue-50 hover:border-blue-300 bg-transparent"
            >
              <Home className="mr-2 h-5 w-5" />
              홈으로 돌아가기
            </Button>
          </Link>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" onClick={() => setCurrentView("list")} className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              목록으로 돌아가기
            </Button>

            <Card>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(selectedPost.status)}>{selectedPost.status}</Badge>
                    <Badge variant="outline">{selectedPost.category}</Badge>
                  </div>
                  {isAuthor && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleEditPost}>
                        <Edit className="h-4 w-4 mr-1" />
                        수정
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDeletePost}
                        className="text-red-600 hover:text-red-700 bg-transparent"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        삭제
                      </Button>
                    </div>
                  )}
                </div>
                <CardTitle className="text-2xl mt-4">{selectedPost.title}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {isAdmin || isAuthor ? `${selectedPost.author} (${selectedPost.company})` : "비공개"}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {selectedPost.createdAt}
                  </span>
                  <span className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {selectedPost.views}
                  </span>
                  {selectedPost.hasReply && (
                    <span className="flex items-center text-blue-600">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      답변완료
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">작성자 정보</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-500">회사명:</span>
                      <span className="ml-2 text-gray-900">
                        {isAdmin || isAuthor ? selectedPost.company : "비공개"}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">성함:</span>
                      <span className="ml-2 text-gray-900">{isAdmin || isAuthor ? selectedPost.author : "비공개"}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">연락처:</span>
                      <span className="ml-2 text-gray-900">{selectedPost.phone}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">업종:</span>
                      <span className="ml-2 text-gray-900">{selectedPost.category}</span>
                    </div>
                  </div>
                </div>

                <div className="prose max-w-none">
                  <h4 className="font-semibold text-gray-900 mb-2">문의 내용</h4>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{selectedPost.content}</p>
                </div>

                {selectedPost.files && selectedPost.files.length > 0 && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Download className="h-4 w-4 mr-2" />
                      첨부파일 ({selectedPost.files.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedPost.files.map((file: any, index: number) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-white rounded border hover:bg-gray-50"
                        >
                          <span className="text-sm text-gray-700">{file.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 hover:text-blue-700"
                            onClick={() => {
                              if (file.url) {
                                const link = document.createElement("a")
                                link.href = file.url
                                link.download = file.name
                                link.click()
                              }
                            }}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedPost.hasReply && selectedPost.reply && (
                  <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="flex items-center mb-3">
                      <MessageCircle className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="font-semibold text-blue-900">기업보험플러스 답변</span>
                      <span className="text-sm text-gray-500 ml-auto">{selectedPost.reply.createdAt}</span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-line">{selectedPost.reply.content}</p>
                  </div>
                )}

                {isAdmin && !selectedPost.hasReply && (
                  <div className="mt-8 p-6 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <h4 className="font-semibold text-green-900 mb-3">답변 작성 (관리자 전용)</h4>
                    <textarea
                      className="w-full p-3 border border-gray-300 rounded-md h-40 mb-3"
                      placeholder="답변 내용을 입력하세요..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                    />
                    <Button onClick={handleReplySubmit} className="bg-green-600 hover:bg-green-700">
                      답변 등록
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // 글쓰기 화면
  if (currentView === "write") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 border-b bg-white shadow-sm">
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="font-semibold hover:bg-blue-50 hover:border-blue-300 bg-transparent"
            >
              <Home className="mr-2 h-5 w-5" />
              홈으로 돌아가기
            </Button>
          </Link>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" onClick={handleCancelEdit} className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              목록으로 돌아가기
            </Button>

            <Card>
              <CardHeader>
                <CardTitle>문의글 작성</CardTitle>
                <CardDescription>
                  보험 관련 문의사항을 자세히 작성해주세요. 전문가가 신속하게 답변드리겠습니다.
                  <br />
                  <strong className="text-blue-600">이메일로도 문의 가능합니다: giupinsu@gmail.com</strong>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Lock className="h-4 w-4" />
                  <AlertDescription>
                    작성하신 글은 비공개로 처리되며, 작성자와 관리자만 확인할 수 있습니다.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">회사명 *</label>
                    <Input
                      placeholder="회사명을 입력하세요"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">성함 *</label>
                    <Input
                      placeholder="성함을 입력하세요"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">업종 *</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={formData.category}
                      onChange={(e) => handleInputChange("category", e.target.value)}
                    >
                      <option value="">업종을 선택하세요</option>
                      <option value="제조업">제조업</option>
                      <option value="서비스업">서비스업</option>
                      <option value="건설업">건설업</option>
                      <option value="의료업">의료업</option>
                      <option value="IT업">IT업</option>
                      <option value="유통업">유통업</option>
                      <option value="기타">기타</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">연락처 *</label>
                    <Input
                      placeholder="010-0000-0000"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">제목 *</label>
                  <Input
                    placeholder="문의 제목을 입력하세요"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">문의 내용 *</label>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-md h-40"
                    placeholder="문의하실 내용을 자세히 작성해주세요.&#10;&#10;예시:&#10;- 업종 및 사업 규모&#10;- 관심 있는 보험 상품&#10;- 구체적인 질문 사항"
                    value={formData.content}
                    onChange={(e) => handleInputChange("content", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">비밀번호 *</label>
                  <Input
                    type="password"
                    placeholder="게시글 확인용 비밀번호를 설정하세요 (4자리 이상)"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    설정한 비밀번호는 게시글 확인 시 필요합니다. 잊지 않도록 주의하세요.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">첨부파일</label>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.hwp"
                    className="w-full p-3 border border-gray-300 rounded-md file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || [])
                      setUploadedFiles(files)
                    }}
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    • 최대 5개 파일, 각 파일당 10MB 이하
                    <br />• 지원 형식: PDF, DOC, DOCX, JPG, PNG, HWP
                    <br />• 사업자등록증, 견적서, 기존 보험증권 등을 첨부하시면 더 정확한 상담이 가능합니다
                  </p>
                  {uploadedFiles.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="text-sm text-gray-600">
                          ✓ {file.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex space-x-4">
                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleFormSubmit}>
                    문의글 등록
                  </Button>
                  <Button variant="outline" onClick={handleCancelEdit}>
                    취소
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // 목록 화면
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 border-b bg-white shadow-sm">
        <Link href="/">
          <Button
            variant="outline"
            size="lg"
            className="font-semibold hover:bg-blue-50 hover:border-blue-300 bg-transparent"
          >
            <Home className="mr-2 h-5 w-5" />
            홈으로 돌아가기
          </Button>
        </Link>
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">문의게시판</h1>
              <p className="text-gray-600">
                보험 관련 문의사항을 남겨주시면 전문가가 답변드립니다.
                <br />
                <strong className="text-blue-600">이메일로도 문의 가능: giupinsu@gmail.com</strong>
              </p>
            </div>
            <Button onClick={() => setCurrentView("write")} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              문의글 등록
            </Button>
          </div>

          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="제목으로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-blue-600" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">등록된 문의가 없습니다.</p>
                </CardContent>
              </Card>
            ) : (
              filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handlePostClick(post)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getStatusColor(post.status)}>{post.status}</Badge>
                          <Badge variant="outline">{post.category}</Badge>
                          <Lock className="h-4 w-4 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            {post.author}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {post.createdAt}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {post.views}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
