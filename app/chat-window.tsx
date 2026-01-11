"use client"

import { useState } from "react"

type User = "A" | "B"

export function UserChat({
  user,
  messages,
  onSend,
}: {
  user: User
  messages: { sender: User; text: string }[]
  onSend: (u: User, t: string) => void
}) {
  const [text, setText] = useState("")

  const sendMessage = () => {
    if (!text.trim()) return
    onSend(user, text)
    setText("")
  }

  return (
    <div className="w-1/2 bg-white rounded-lg shadow p-4 flex flex-col">
      <h2 className="font-bold mb-2">User {user}</h2>

      <div className="flex-1 overflow-auto space-y-2 border p-2 mb-2">
        {messages.map((m, i) => {
          const isMe = m.sender === user
          return (
            <div
              key={i}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <span
                className={`px-3 py-1 rounded-lg text-sm max-w-[70%] wrap-break-word
                  ${isMe
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-black"
                  }`}
              >

                {m.text}
              </span>
            </div>
          )
        })}
      </div>

      <div className="flex gap-2">
        <input
          className="border flex-1 px-2 py-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage()
            }
          }}
        />
        <button
          className="bg-black text-white px-3"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  )
}
