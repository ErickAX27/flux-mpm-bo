import { ref } from 'vue'

const isLoading = ref(false)

export function useGlobalLoading(): {
  isLoading: typeof isLoading;
  showLoading: () => void;
  hideLoading: () => void;
} {
  return {
    isLoading,
    showLoading: (): void => {
      isLoading.value = true
    },
    hideLoading: (): void => {
      isLoading.value = false
    }
  }
}
