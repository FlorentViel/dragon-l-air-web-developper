<template>
  <div
    class="scroll-progress"
    :class="theme?.isDarkMode ? 'scroll-progress-dark' : 'scroll-progress-light'"
    role="progressbar"
    :aria-valuenow="progress"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div class="scroll-progress-bar" :style="{ width: `${progress}%` }"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

defineProps({
  theme: { type: Object, default: () => ({ isDarkMode: false }) },
});

const progress = ref(0);

const updateProgress = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progress.value = scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0;
};

onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress);
});
</script>

<style lang="scss" scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 9998;
  background: rgba(116, 108, 247, 0.2);
  overflow: hidden;
}

.scroll-progress-bar {
  height: 100%;
  background: $gradientLightPrimary;
  transition: width 0.1s ease-out;
}

.scroll-progress-dark .scroll-progress-bar {
  background: $gradientDarkPrimary;
}
</style>
