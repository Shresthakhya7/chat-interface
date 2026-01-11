const algorithm = { name: "AES-GCM", length: 256 }
const encoder = new TextEncoder()
const decoder = new TextDecoder()

export async function createKey() {
  return crypto.subtle.generateKey(algorithm, true, ["encrypt", "decrypt"])
}

export async function encrypt(text: string, key: CryptoKey) {
  console.log("ENCRYPT INPUT:", text)

  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(text)
  )

  const payload = JSON.stringify({
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(encrypted)),
  })
  console.log("ENCRYPT OUTPUT (cipher):", payload)

  return payload
}

export async function decrypt(payload: string, key: CryptoKey) {
  console.log(" DECRYPT INPUT (cipher):", payload)

  const { iv, data } = JSON.parse(payload)

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(iv) },
    key,
    new Uint8Array(data)
  )

  const text = decoder.decode(decrypted)

  console.log("DECRYPT OUTPUT (plain):", text)

  return text
}
