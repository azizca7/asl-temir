"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Settings, Bot, Bell } from "lucide-react"

export default function AdminSettingsPage() {
  const [telegramSettings, setTelegramSettings] = useState({
    botToken: "",
    chatId: "",
    isEnabled: true,
  })

  const [testMessage, setTestMessage] = useState("")

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault()
    // Bu yerda sozlamalarni saqlash logikasi bo'ladi
    alert("Sozlamalar saqlandi!")
  }

  const handleTestMessage = async () => {
    if (!testMessage.trim()) {
      alert("Test xabarini kiriting!")
      return
    }

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: testMessage }),
      })

      if (response.ok) {
        alert("Test xabar muvaffaqiyatli yuborildi!")
        setTestMessage("")
      } else {
        alert("Xatolik yuz berdi. Bot token va Chat ID ni tekshiring.")
      }
    } catch (error) {
      alert("Xatolik yuz berdi!")
    }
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
                  Orqaga
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Sozlamalar</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Telegram Bot Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-blue-600" />
                <CardTitle>Telegram Bot Sozlamalari</CardTitle>
              </div>
              <CardDescription>
                Buyurtmalar haqida Telegram orqali xabar olish uchun bot sozlamalarini kiriting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <Label htmlFor="botToken">Bot Token *</Label>
                  <Input
                    id="botToken"
                    type="password"
                    placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
                    value={telegramSettings.botToken}
                    onChange={(e) => setTelegramSettings({ ...telegramSettings, botToken: e.target.value })}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">BotFather dan olgan bot tokenni kiriting</p>
                </div>

                <div>
                  <Label htmlFor="chatId">Chat ID *</Label>
                  <Input
                    id="chatId"
                    placeholder="123456789"
                    value={telegramSettings.chatId}
                    onChange={(e) => setTelegramSettings({ ...telegramSettings, chatId: e.target.value })}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">@userinfobot dan olgan chat ID ni kiriting</p>
                </div>

                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  <Settings className="h-4 w-4 mr-2" />
                  Sozlamalarni saqlash
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Test Message */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Bell className="h-5 w-5 text-green-600" />
                <CardTitle>Test xabar</CardTitle>
              </div>
              <CardDescription>Telegram bot ishlayotganini tekshirish uchun test xabar yuboring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="testMessage">Test xabar matni</Label>
                  <Textarea
                    id="testMessage"
                    placeholder="Bu test xabari..."
                    value={testMessage}
                    onChange={(e) => setTestMessage(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button onClick={handleTestMessage} variant="outline">
                  <Bell className="h-4 w-4 mr-2" />
                  Test xabar yuborish
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Qo'llanma</CardTitle>
              <CardDescription>Telegram bot sozlash bo'yicha qadamlar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">1. Bot yaratish</h3>
                  <p className="text-sm text-gray-600">
                    • Telegram da @BotFather ga yozing
                    <br />• /newbot buyrug'ini yuboring
                    <br />• Bot nomini kiriting
                    <br />• Bot username ini kiriting
                    <br />• Sizga bot token beriladi
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">2. Chat ID olish</h3>
                  <p className="text-sm text-gray-600">
                    • @userinfobot ga yozing
                    <br />• Sizga chat ID yuboriladi
                    <br />• Bu raqamni yuqoridagi Chat ID maydoniga kiriting
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">3. Botni ishga tushirish</h3>
                  <p className="text-sm text-gray-600">
                    • Yaratgan botingizga yozing
                    <br />• /start buyrug'ini yuboring
                    <br />• Endi buyurtmalar haqida xabarlar keladi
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
