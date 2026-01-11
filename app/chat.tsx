"use client"

import { useEffect, useState } from "react"
import { createKey, encrypt, decrypt } from "./crypto"
import { SimpleWebSocket } from "./websocket"
import { UserChat } from "./chat-window"

type User = "A" | "B"

interface Message {
  sender: User
  text: string
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [ws, setWs] = useState<SimpleWebSocket | null>(null)

  const [keyA, setKeyA] = useState<CryptoKey | null>(null)
  const [keyB, setKeyB] = useState<CryptoKey | null>(null)

  const send = async (from: User, text: string) => {
    if (!ws || !keyA || !keyB || !text) return

    const to = from === "A" ? "B" : "A"
    const encryptKey = to === "A" ? keyA : keyB

    const payload = await encrypt(text, encryptKey)


    ws.send(
      JSON.stringify({
        from,
        to,
        payload,
      })
    )

    setMessages((m) => [...m, { sender: from, text }])
  }

  useEffect(() => {
    let socket: SimpleWebSocket | null = null

    const init = async () => {
      const a = await createKey()
      const b = await createKey()

      setKeyA(a)
      setKeyB(b)

      const socket = new SimpleWebSocket()

      socket.onMessage(async (raw) => {
        const msg = JSON.parse(raw)

        if (msg.to === "A") {
          const text = await decrypt(msg.payload, a)
          console.log("DECRYPTED FOR A:", text)

        }
        else if (msg.to === "B") {
          const text = await decrypt(msg.payload, b)
          console.log("DECRYPTED FOR B:", text)

        }
      })

      socket.connect()
      setWs(socket)
    }

    init()
    return () => {
      socket?.close()
      socket = null
    }
  }, [])

  return (
    <div className="flex gap-6 p-6 min-h-screen bg-gray-100">
      <UserChat user="A" messages={messages} onSend={send} />
      <UserChat user="B" messages={messages} onSend={send} />
    </div>
  )
}
