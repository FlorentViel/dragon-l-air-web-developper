<template>
  <svg 
    class="close-icon" 
    :class="theme.isDarkMode ? 'close-icon-dark' : 'close-icon-light'"
    width="16" 
    height="16" 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M18 6L6 18M6 6L18 18" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup>
defineProps(['theme']);
</script>

<style lang="scss" scoped>
.close-icon {
  transition: all $transition-duration ease;
  cursor: pointer;
  
  &.close-icon-light {
    color: $textSecondaryLight;
    
    &:hover {
      color: $StartLightGradient;
      transform: scale(1.1) rotate(90deg);
    }
  }
  
  &.close-icon-dark {
    color: $textSecondaryDark;
    
    &:hover {
      color: $StartDarkGradient;
      transform: scale(1.1) rotate(90deg);
    }
  }
}
</style>
