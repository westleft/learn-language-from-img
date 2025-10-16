export function useAnalyzeImage() {
  async function analyzeImage(blob: Blob) {
    try {
      const session = await LanguageModel.create({
        expectedInputs: [{ type: 'image' }],
        outputLanguage: ['en'],
      })

      const response: string = await session.prompt([
        {
          role: 'user',
          content: [
            {
              type: 'text',
              value: 'Please describe the image in **one short sentence**, suitable for language learning.',
            },
            { type: 'image', value: blob },
          ],
        },
      ])

      return response
    } catch (error) {
      console.error('Error analyzing image:', error)
      return null
    }
  }

  return {
    analyzeImage,
  }
}
