<script setup lang="ts">
import { inject, onMounted, ref } from 'vue'
import { base64ToBlob, splitTextFn } from '@/shared/utils'
import { useAnalyzeImage, useSpeech, useTranslate } from './composables'

const imgBlob = inject<Blob>('imgBlob')
const imgUrl = inject<string>('imgUrl')

const { analyzeImage } = useAnalyzeImage()
const { spechWord } = useSpeech()
const { translateLongSentence, translateWord, translateLoading, translatedWord, resetTranslate } = useTranslate()

const text = ref<string>('')
const splitedText = ref<string[]>([])

onMounted(async () => {
  const blob = base64ToBlob(imgBlob)
  const result = await analyzeImage(blob)

  splitedText.value = splitTextFn(result!)
  text.value = result!
})
</script>

<template>
  <div class="modal">
    <div class="modal-content">
      <img class="modal__img" :src="imgUrl" alt="img" />
      <div class="modal__text">
        <span
          v-for="item in splitedText"
          :key="item"
          class="modal__text-item"
          @mouseenter="translateWord(item)"
          @mouseleave="resetTranslate"
        >
          {{ `${item} ` }}
          <div class="tooltip">
            <svg class="audio-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" @click="spechWord(item)">
              <path d="M144 416L192 416L326.1 535.2C332.5 540.9 340.7 544 349.2 544C368.4 544 384 528.4 384 509.2L384 130.8C384 111.6 368.4 96 349.2 96C340.7 96 332.5 99.1 326.1 104.8L192 224L144 224C117.5 224 96 245.5 96 272L96 368C96 394.5 117.5 416 144 416zM476.6 245.5C466.3 237.1 451.2 238.7 442.8 249C434.4 259.3 436 274.4 446.3 282.8C457.1 291.6 464 305 464 320C464 335 457.1 348.4 446.3 357.3C436 365.7 434.5 380.8 442.8 391.1C451.1 401.4 466.3 402.9 476.6 394.6C498.1 376.9 512 350.1 512 320C512 289.9 498.1 263.1 476.5 245.5z" /></svg>

            {{ translateLoading ? '' : translatedWord }}
          </div>
        </span>
      </div>
      <div v-if="splitedText.length === 0" class="skeleton-container">
        <div class="skeleton"></div>
        <div class="skeleton"></div>
      </div>
      <div class="skeleton"></div>
      <div class="modal__buttons">
        <button @click="spechWord(text)">
          <svg class="modal__buttons-icon audio-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M144 416L192 416L326.1 535.2C332.5 540.9 340.7 544 349.2 544C368.4 544 384 528.4 384 509.2L384 130.8C384 111.6 368.4 96 349.2 96C340.7 96 332.5 99.1 326.1 104.8L192 224L144 224C117.5 224 96 245.5 96 272L96 368C96 394.5 117.5 416 144 416zM476.6 245.5C466.3 237.1 451.2 238.7 442.8 249C434.4 259.3 436 274.4 446.3 282.8C457.1 291.6 464 305 464 320C464 335 457.1 348.4 446.3 357.3C436 365.7 434.5 380.8 442.8 391.1C451.1 401.4 466.3 402.9 476.6 394.6C498.1 376.9 512 350.1 512 320C512 289.9 498.1 263.1 476.5 245.5z" /></svg>
          播放
        </button>
        <button @click="translateLongSentence(text)">
          <svg class="modal__buttons-icon translate-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M200 64C213.3 64 224 74.7 224 88L224 144L360 144C373.3 144 384 154.7 384 168C384 181.3 373.3 192 360 192L343.8 192L327.3 230.4C308.7 273.9 282.1 313.2 249.4 346.4C263.3 355.6 278 363.8 293.4 370.8L354.3 398.7L426.1 238.2C430 229.6 438.5 224 448 224C457.5 224 466 229.6 469.9 238.2L605.9 542.2C611.3 554.3 605.9 568.5 593.8 573.9C581.7 579.3 567.5 573.9 562.1 561.8L532.7 496L363.4 496L334 561.8C328.6 573.9 314.4 579.3 302.3 573.9C290.2 568.5 284.8 554.3 290.2 542.2L334.8 442.5L273.5 414.4C252 404.5 231.6 392.7 212.6 379.2C195.1 392.8 176.3 404.9 156.4 415.3L99.1 445.3C87.4 451.5 72.9 446.9 66.7 435.2C60.5 423.5 65.1 409 76.8 402.8L134 372.8C148 365.5 161.4 357.1 174.1 348C146.6 322.4 123 292.8 104.1 260C97.5 248.5 101.4 233.8 112.9 227.2C124.4 220.6 139.1 224.5 145.7 236C163.1 266.3 185.2 293.5 211.1 316.7C241.6 286.9 266.2 251.2 283.3 211.4L291.6 192L56 192C42.7 192 32 181.3 32 168C32 154.7 42.8 144 56 144L176 144L176 88C176 74.7 186.7 64 200 64zM511.2 448L448 306.8L384.8 448L511.2 448z" /></svg>
          翻譯為中文
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  width: 500px;
  background-color: #fff;
  border-radius: 10px;
  color: #000;
  .modal__img {
    height: 300px;
    width: 100%;
    object-fit: contain;
  }

  .modal__text-item {
    position: relative;
    color: #333;

    &:hover {
      .tooltip {
        opacity: 1;
        visibility: visible;
      }
    }

    .tooltip {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      opacity: 0;
      visibility: hidden;
      position: absolute;
      transform: translateX(-50%);
      left: 50%;
      bottom: 120%;
      background-color: #000;
      color: #fff;
      padding: 4px 8px;
      border-radius: 5px;
      font-size: 12px;
      white-space: nowrap;
      transition: opacity 0.1s ease-in-out, visibility 0.1s ease-in-out;
      min-width: 40px;

      &::after {
        content: "";
        position: absolute;
        top: 100%; /* 在 tooltip 下方 */
        left: 50%;
        transform: translateX(-50%);
        border-width: 6px;
        border-style: solid;
        border-color: #000 transparent transparent transparent;
        /* 黑色向上的三角形 */
      }
    }

    .audio-icon {
      height: 24px;
      fill: #fff;
      margin-right: 4px;
      cursor: pointer;
      transition: all 0.1s ease-in-out;
      &:hover {
        fill: #c4c4c4;
      }
    }
  }

  .modal__text {
    line-height: 140%;
    border-radius: 8px;
    font-size: 16px;
    padding: 20px;
  }

  .modal__buttons {
    display: flex;
    justify-content: space-between;
    padding: 0 20px 20px;
    border-radius: 8px;
    gap: 20px;

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 50%;
      border-radius: 8px;
      border: none;
      padding: 12px;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.1s ease-in-out;

      .modal__buttons-icon {
        height: 20px;
        margin-right: 4px;
        &.audio-icon {
          fill: #fff;
        }
        &.translate-icon {
          fill: #137feb;
        }
      }

      &:first-child {
        background-color: #137feb;
        color: #fff;
        &:hover {
          background-color: #4a96e2;
        }
      }

      &:last-child {
        background-color: #dfe9f6;
        color: #137feb;
        &:hover {
          background-color: rgb(123, 170, 232);
        }
      }
    }

    .modal__buttons-icon {
      height: 40px;
    }
  }
}

.skeleton-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;

  .skeleton {
    width: 100%;
    height: 20px;
    background: linear-gradient(90deg, #eee 25%, #ddd 37%, #eee 63%);
    background-size: 400% 100%;
    border-radius: 4px;
    animation: shimmer 5s infinite;
  }
}



/* shimmer 動畫 */
@keyframes shimmer {
  0% { background-position: -100% 0; }
  100% { background-position: 100% 0; }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
