"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Bot, CheckCircle, XCircle, AlertCircle, ExternalLink } from "lucide-react"

export default function TestTelegramPage() {
  const [testMessage, setTestMessage] = useState("🔧 Salom! Bu Po'lat Asboblar test xabari")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [botInfo, setBotInfo] = useState<any>(null)

  const testBotConnection = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/telegram", {
        method: "GET",
      })
      const data = await response.json()
      setBotInfo(data)
      console.log("Bot ma'lumotlari:", data)
    } catch (error) {
      setBotInfo({ error: "Xatolik yuz berdi", details: error })
    }
    setIsLoading(false)
  }

  const sendTestMessage = async () => {
    if (!testMessage.trim()) {
      alert("Test xabarini kiriting!")
      return
    }

    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: testMessage }),
      })

      const data = await response.json()
      setResult(data)
      console.log("Test xabar javobi:", data)

      if (response.ok) {
        alert("✅ Test xabar muvaffaqiyatli yuborildi! @asil_temir_bot ni tekshiring!")
      } else {
        alert(`❌ Xatolik: ${data.error}`)
      }
    } catch (error) {
      setResult({ error: "Network xatolik", details: error })
      alert("❌ Network xatolik yuz berdi!")
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Admin Panel
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">@asil_temir_bot Test</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Bot Info */}
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 text-blue-600" />
                  <CardTitle>Sizning Botingiz: @asil_temir_bot</CardTitle>
                </div>
                <a
                  href="https://t.me/asil_temir_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800"
                >
                  <span className="text-sm">Botga o'tish</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <CardDescription>
                Avval botga o'tib "START BOT" tugmasini bosing va /start buyrug'ini yuboring
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Step by step */}
          <Card>
            <CardHeader>
              <CardTitle>1-qadam: Botni ishga tushiring</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <span>
                    <a
                      href="https://t.me/asil_temir_bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline font-medium"
                    >
                      t.me/asil_temir_bot
                    </a>{" "}
                    ga o'ting
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <span>"START BOT" tugmasini bosing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <span>
                    <code className="bg-gray-100 px-2 py-1 rounded">/start</code> buyrug'ini yuboring
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bot Connection Test */}
          <Card>
            <CardHeader>
              <CardTitle>2-qadam: Bot ulanishini tekshiring</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={testBotConnection} disabled={isLoading} variant="outline">
                  {isLoading ? "Tekshirilmoqda..." : "🤖 Bot Ma'lumotlarini Olish"}
                </Button>

                {botInfo && (
                  <div className="p-4 rounded-lg border">
                    {botInfo.success ? (
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-semibold text-green-800">✅ Bot muvaffaqiyatli ulandi!</p>
                          <p className="text-sm text-gray-600">Bot nomi: {botInfo.bot_info?.result?.first_name}</p>
                          <p className="text-sm text-gray-600">Username: @{botInfo.bot_info?.result?.username}</p>
                          <p className="text-sm text-green-600 font-medium">Bot tayyor - test xabar yuboring! 👇</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start space-x-2">
                        <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-semibold text-red-800">❌ Bot ulanishida xatolik!</p>
                          <p className="text-sm text-gray-600">{botInfo.error}</p>
                          <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-auto">
                            {JSON.stringify(botInfo.details, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Test Message */}
          <Card>
            <CardHeader>
              <CardTitle>3-qadam: Test xabar yuboring</CardTitle>
              <CardDescription>@asil_temir_bot ga test xabar yuborib ko'ring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="testMessage">Test xabar matni</Label>
                  <Textarea
                    id="testMessage"
                    value={testMessage}
                    onChange={(e) => setTestMessage(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button onClick={sendTestMessage} disabled={isLoading} className="bg-green-600 hover:bg-green-700">
                  {isLoading ? "Yuborilmoqda..." : "📤 Test Xabar Yuborish"}
                </Button>

                {result && (
                  <div className="p-4 rounded-lg border">
                    {result.success ? (
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-semibold text-green-800">✅ Xabar muvaffaqiyatli yuborildi!</p>
                          <p className="text-sm text-gray-600">
                            <a
                              href="https://t.me/asil_temir_bot"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              @asil_temir_bot
                            </a>{" "}
                            ni tekshiring - xabar kelgan bo'lishi kerak!
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start space-x-2">
                        <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-semibold text-red-800">❌ Xabar yuborishda xatolik!</p>
                          <p className="text-sm text-gray-600">{result.error}</p>
                          {result.details && (
                            <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-auto">
                              {JSON.stringify(result.details, null, 2)}
                            </pre>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Current Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-blue-600" />
                <CardTitle>Joriy Sozlamalar</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-100 p-4 rounded-lg">
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>🤖 Bot:</strong> @asil_temir_bot
                  </p>
                  <p>
                    <strong>🔑 Token:</strong> 7561232365:AAE... (yashirilgan)
                  </p>
                  <p>
                    <strong>💬 Chat ID:</strong> 5337229589
                  </p>
                  <p>
                    <strong>🔗 Bot Link:</strong>{" "}
                    <a
                      href="https://t.me/asil_temir_bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      t.me/asil_temir_bot
                    </a>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
