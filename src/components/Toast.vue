<template>
  <Transition name="toast">
    <div
      v-if="visible"
      class="toast"
      :class="[type, theme.isDarkMode ? 'toast-dark' : 'toast-light']"
      role="alert"
    >
      <i :class="iconClass" class="toast-icon"></i>
      <span class="toast-message">{{ message }}</span>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  message: { type: String, default: '' },
  type: { type: String, default: 'success' }, // success, error, info
  visible: { type: Boolean, default: false },
  theme: { type: Object, default: () => ({ isDarkMode: false }) },
});

const iconClass = {
  success: 'fas fa-check-circle',
  error: 'fas fa-exclamation-circle',
  info: 'fas fa-info-circle',
}[props.type];
</script>

<style lang="scss" scoped>
.toast {
  position: fixed;
  bottom: $spacing-xl;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md $spacing-xl;
  border-radius: $border-radius-lg;
  font-weight: 600;
  font-size: 1rem;
  box-shadow: $shadowHeavy;
  z-index: 9999;
  max-width: 90vw;

  &.toast-light {
    background: $frostWhite;
    color: $deepOcean;
    border: 1px solid rgba(116, 108, 247, 0.2);
  }

  &.toast-dark {
    background: $bgDark3;
    color: $textPrimaryDark;
    border: 1px solid rgba(116, 108, 247, 0.3);
  }

  &.success {
    .toast-icon { color: $success; }
  }

  &.error {
    .toast-icon { color: $error; }
  }

  &.info {
    .toast-icon { color: $info; }
  }
}

.toast-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.toast-message {
  flex: 1;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>
