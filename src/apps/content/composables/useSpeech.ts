export function useSpeech() {
  function spechWord(text: string) {
    try {
      console.log('spech', text)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      speechSynthesis.speak(utterance)
    } catch (error) {
      console.error('Error speaking word:', error)
    }
  }

  return {
    spechWord,
  }
}
