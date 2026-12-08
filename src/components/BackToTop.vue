<template>
  <Transition name="back-to-top">
    <button
      v-show="visible"
      class="back-to-top"
      :class="theme?.isDarkMode ? 'back-to-top-dark' : 'back-to-top-light'"
      aria-label="Retour en haut"
      @click="scrollToTop"
    >
      <i class="fas fa-chevron-up"></i>
    </button>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

defineProps({
  theme: { type: Object, default: () => ({ isDarkMode: false }) },
});

const visible = ref(false);
const threshold = 400;

const checkVisibility = () => {
  visible.value = window.scrollY > threshold;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  window.addEventListener('scroll', checkVisibility, { passive: true });
  checkVisibility();
});

onUnmounted(() => {
  window.removeEventListener('scroll', checkVisibility);
});
</script>

<style lang="scss" scoped>
.back-to-top {
  position: fixed;
  bottom: $spacing-xl;
  right: $spacing-xl;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9997;
  box-shadow: $shadowMedium;
  transition: all $transition-duration ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadowHeavy;
  }

  i {
    font-size: 1.25rem;
  }
}

.back-to-top-light {
  background: $gradientLightPrimary;
  color: white;
}

.back-to-top-dark {
  background: $gradientDarkPrimary;
  color: white;
}

.back-to-top-enter-active,
.back-to-top-leave-active {
  transition: all 0.3s ease;
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
