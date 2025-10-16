chrome.contextMenus.create({
  id: 'learn',
  title: 'learn!',
  contexts: ['image'],
  type: 'normal',
})

chrome.contextMenus.onClicked.addListener(async (message, tab) => {
  const base64 = await imageUrlToBase64(message.srcUrl)
  console.log('message', base64)
  chrome.tabs.sendMessage(tab.id, {
    imgBlob: base64,
    imgUrl: message.srcUrl,
    gg: 'gg',
  })
  return true
})

async function imageUrlToBase64(url: string): Promise<string> {
  const res = await fetch(url)
  const blob = await res.blob()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

// chrome.runtime.onMessage.addListener((message, tab, sendResponse) => {
//   console.log('Received image URL:', message.imageUrl)
//   chrome.tabs.sendMessage(tab.id, { imageUrl: message.imageUrl })
// })
