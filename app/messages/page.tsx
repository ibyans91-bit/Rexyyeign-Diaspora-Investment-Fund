"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { mockMessages, mockUsers, type Message } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Inbox } from "@/components/icons"
import { cn } from "@/lib/utils"

function MessagesContent() {
  const [mounted, setMounted] = useState(false)
  const { user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [composing, setComposing] = useState(false)
  const [newMessage, setNewMessage] = useState({
    subject: "",
    content: "",
    toEmail: "",
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    if (!user) {
      router.push("/login")
      return
    }

    const listingId = searchParams.get("listingId")
    const listingType = searchParams.get("listingType")

    if (listingId && listingType) {
      setComposing(true)
      setNewMessage({
        subject: `Inquiry about ${listingType} listing`,
        content: `Hi, I'm interested in this ${listingType} listing. Can you provide more information?`,
        toEmail: "",
      })
    }
  }, [user, router, searchParams, mounted])

  if (!mounted || !user) {
    return null
  }

  const userMessages = messages.filter((m) => m.fromId === user.id || m.toId === user.id)

  const handleSendReply = () => {
    if (!selectedMessage || !replyContent.trim()) return

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      fromId: user.id,
      toId: selectedMessage.fromId === user.id ? selectedMessage.toId : selectedMessage.fromId,
      listingId: selectedMessage.listingId,
      listingType: selectedMessage.listingType,
      subject: `Re: ${selectedMessage.subject}`,
      content: replyContent,
      timestamp: new Date(),
      read: false,
    }

    setMessages([...messages, newMsg])
    setReplyContent("")
  }

  const handleSendNewMessage = () => {
    if (!newMessage.subject.trim() || !newMessage.content.trim() || !newMessage.toEmail.trim()) {
      return
    }

    const recipient = mockUsers.find((u) => u.email === newMessage.toEmail)
    if (!recipient) {
      alert("Recipient not found")
      return
    }

    const msg: Message = {
      id: `msg-${Date.now()}`,
      fromId: user.id,
      toId: recipient.id,
      subject: newMessage.subject,
      content: newMessage.content,
      timestamp: new Date(),
      read: false,
    }

    setMessages([...messages, msg])
    setComposing(false)
    setNewMessage({ subject: "", content: "", toEmail: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
          <Button onClick={() => setComposing(true)}>Compose Message</Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Inbox className="h-5 w-5" />
                Inbox ({userMessages.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px]">
                {userMessages.length > 0 ? (
                  <div className="divide-y divide-border">
                    {userMessages.map((message) => {
                      const sender = mockUsers.find((u) => u.id === message.fromId)
                      const isFromUser = message.fromId === user.id

                      return (
                        <div
                          key={message.id}
                          onClick={() => setSelectedMessage(message)}
                          className={cn(
                            "p-4 cursor-pointer hover:bg-muted/50 transition-colors",
                            selectedMessage?.id === message.id && "bg-muted",
                          )}
                        >
                          <div className="flex items-start justify-between mb-1">
                            <p className="font-semibold text-sm">{isFromUser ? "You" : sender?.name}</p>
                            {!message.read && message.toId === user.id && (
                              <Badge variant="default" className="text-xs">
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium line-clamp-1">{message.subject}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{message.content}</p>
                          <p className="text-xs text-muted-foreground mt-2">{message.timestamp.toLocaleDateString()}</p>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <Inbox className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No messages yet</p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Message Detail / Compose */}
          <Card className="lg:col-span-2">
            {composing ? (
              <>
                <CardHeader>
                  <CardTitle>New Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="to">To (Email)</Label>
                    <Input
                      id="to"
                      type="email"
                      placeholder="recipient@example.com"
                      value={newMessage.toEmail}
                      onChange={(e) => setNewMessage({ ...newMessage, toEmail: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      Try: landlord@example.com, john.seller@example.com, admin@rexyyeign.com
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Message subject"
                      value={newMessage.subject}
                      onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="content">Message</Label>
                    <Textarea
                      id="content"
                      placeholder="Write your message..."
                      rows={8}
                      value={newMessage.content}
                      onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSendNewMessage}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                    <Button variant="outline" onClick={() => setComposing(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : selectedMessage ? (
              <>
                <CardHeader>
                  <CardTitle className="text-xl">{selectedMessage.subject}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    From: {mockUsers.find((u) => u.id === selectedMessage.fromId)?.name} •{" "}
                    {selectedMessage.timestamp.toLocaleString()}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedMessage.content}</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reply">Reply</Label>
                    <Textarea
                      id="reply"
                      placeholder="Write your reply..."
                      rows={4}
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                    />
                  </div>

                  <Button onClick={handleSendReply}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Reply
                  </Button>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex items-center justify-center h-[600px]">
                <div className="text-center text-muted-foreground">
                  <p>Select a message to view</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MessagesContent />
    </Suspense>
  )
}
