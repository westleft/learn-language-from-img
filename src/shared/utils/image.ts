export function getDecodedImageName(url: string): string | null {
  try {
    const parsedUrl = new URL(url)
    const pathname = parsedUrl.pathname
    const segments = pathname.split('/').filter(Boolean)
    let filename = segments.pop() || null
    if (!filename) {
      return null
    }

    filename = decodeURIComponent(filename)

    // 移除副檔名
    const dotIndex = filename.lastIndexOf('.')
    if (dotIndex !== -1) {
      filename = filename.substring(0, dotIndex)
    }

    return filename
  } catch (error) {
    console.error('Invalid URL:', error)
    return null
  }
}
