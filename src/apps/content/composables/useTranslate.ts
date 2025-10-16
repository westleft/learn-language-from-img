import { Converter } from 'opencc-js'
import { ref } from 'vue'

export function useTranslate() {
  const translateLoading = ref<boolean>(false)
  const translatedWord = ref<string>('')

  function resetTranslate() {
    translateLoading.value = false
    translatedWord.value = ''
  }

  async function translateWord(text: string) {
    translateLoading.value = true
    const converter = Converter({ from: 'cn', to: 'tw' })
    const translator = await Translator.create({
      sourceLanguage: 'en',
      targetLanguage: 'zh-TW',
    })

    const translatedResult = await translator.translate(text)
    const traditional = converter(translatedResult)
    translatedWord.value = traditional
    translateLoading.value = false
  }

  async function translateLongSentence(text: string) {
    const converter = Converter({ from: 'cn', to: 'tw' })
    const translator = await Translator.create({
      sourceLanguage: 'en',
      targetLanguage: 'zh-TW',
    })

    const translatedResult = await translator.translate(text)
    const traditional = converter(translatedResult)
    console.log(traditional)
  }

  return {
    translateWord,
    translateLoading,
    translatedWord,
    resetTranslate,
    translateLongSentence
  }
}
