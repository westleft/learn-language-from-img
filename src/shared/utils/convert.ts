export function base64ToBlob(base64, mime = '') {
  const parts = base64.split(',')
  const base64Data = parts.length > 1 ? parts[1] : parts[0]

  // 解碼成二進位
  const byteCharacters = atob(base64Data)
  const byteNumbers = Array.from({ length: byteCharacters.length })
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i)
  }
  const byteArray = new Uint8Array(byteNumbers)

  return new Blob([byteArray], { type: mime })
}
