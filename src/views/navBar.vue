<template>
  <header class="header" :class="theme.isDarkMode ? 'header-dark' : 'header-light'">
    <router-link :to="{ name: 'home' }" class="brand" aria-label="Accueil Dragon's Lair">
      <img
        class="brand-logo"
        :src="theme.isDarkMode ? images.nightLogo : images.lightLogo"
        alt=""
      />
      <span class="brand-text">
        <span class="brand-name" :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Dragon's Lair</span>
        <span class="brand-role" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">Web developer</span>
      </span>
    </router-link>

    <button
      class="burger"
      type="button"
      :aria-expanded="isOpen"
      :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
      aria-controls="site-nav"
      @click="isOpen = !isOpen"
    >
      <CloseIcon v-if="isOpen" :theme="theme" />
      <template v-else>
        <span :class="theme.isDarkMode ? 'bar-dark' : 'bar-light'"></span>
        <span :class="theme.isDarkMode ? 'bar-dark' : 'bar-light'"></span>
        <span :class="theme.isDarkMode ? 'bar-dark' : 'bar-light'"></span>
      </template>
    </button>

    <nav id="site-nav" :class="{ open: isOpen }">
      <router-link
        v-for="item in navigation"
        :key="item.route"
        :to="{ name: item.route }"
        class="nav-link"
        :class="[
          theme.isDarkMode ? 'link-section-dark' : 'link-section-light',
          { active: isActive(item.route) }
        ]"
        @click="isOpen = false"
      >
        {{ item.title }}
      </router-link>
      <ToggleDarkMode :theme="theme" />
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { images } from '@/config/images';
import { navigation } from '@/data/site';
import ToggleDarkMode from '@/components/NavBar/ToggleDarkMode.vue';
import CloseIcon from '@/components/NavBar/CloseIcon.vue';

defineProps(['theme']);

const route = useRoute();
const isOpen = ref(false);

function isActive(name) {
  return route.name === name || route.meta.nav === name;
}
</script>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.25rem;
  backdrop-filter: blur(16px);
}

.header-light {
  background: rgba(249, 254, 255, 0.86);
  border-bottom: 1px solid rgba(116, 108, 247, 0.35);
}

.header-dark {
  background: rgba(0, 18, 20, 0.82);
  border-bottom: 1px solid rgba(51, 66, 255, 0.45);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  min-width: 0;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-name {
  font-size: 0.95rem !important;
  text-align: left !important;
}

.brand-role {
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  text-decoration: none;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-size: 0.9rem;
}

.nav-link.active {
  color: #fff !important;
  background: $borderLightGardient;
}

.header-dark .nav-link.active {
  background: $borderDarkGardient;
}

.burger {
  display: none;
  width: 42px;
  height: 42px;
  border: 0;
  background: transparent;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
}

.burger span {
  display: block;
  height: 2px;
  width: 22px;
  border-radius: 2px;
}

.bar-light { background: $StartLightGradient; }
.bar-dark { background: #e5edff; }

@media (max-width: 860px) {
  .burger { display: flex; }

  nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 0.75rem 1rem 1rem;
    gap: 0.35rem;
  }

  .header-light nav { background: rgba(249, 254, 255, 0.98); }
  .header-dark nav { background: rgba(0, 18, 20, 0.98); }

  nav.open { display: flex; }
}
</style>
