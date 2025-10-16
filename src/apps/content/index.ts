import { createApp } from 'vue'
import Modal from './Modal.vue'

chrome.runtime.onMessage.addListener(async (request) => {
  const modal = document.createElement('div')
  modal.id = 'modal'
  document.body.appendChild(modal)
  const app = createApp(Modal)
  app.provide('imgBlob', request.imgBlob)
  app.provide('imgUrl', request.imgUrl)
  app.mount('#modal')
})
