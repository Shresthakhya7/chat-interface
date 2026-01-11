type MessageHandler = (msg: string) => void

export class SimpleWebSocket {
  private ws: WebSocket | null = null
  private handlers = new Set<MessageHandler>()


  connect() {
     this.ws = new WebSocket("wss://ws.postman-echo.com/raw")

    this.ws.onmessage = (e) => {
      this.handlers.forEach((h) => h(e.data))
    }

    this.ws.onopen = () => console.log("Connected")
    this.ws.onclose = () => console.log("Disconnected")
    this.ws.onerror = (e) => console.error("WS error", e)
  }

  
  send(message: string) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(message)
    }
  }

  onMessage(handler: MessageHandler) {
    this.handlers.add(handler)
  }

  close() {
    this.ws?.close()
  }
}
