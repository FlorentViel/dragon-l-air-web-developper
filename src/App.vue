<template>
  <div class="site" :class="theme.isDarkMode ? 'is-dark' : 'is-light'">
    <ScrollProgress :theme="theme" />
    <BackToTop :theme="theme" />
    <ContactTopBar :theme="theme" />
    <NavBar :theme="theme" />
    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" :theme="theme" />
        </transition>
      </router-view>
    </main>
    <Footer :theme="theme" />
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';
import ContactTopBar from '@/views/contact-top-bar.vue';
import NavBar from '@/views/navBar.vue';
import Footer from '@/views/footer.vue';
import ScrollProgress from '@/components/ScrollProgress.vue';
import BackToTop from '@/components/BackToTop.vue';
import { images } from '@/config/images';
import { usePageSeo } from '@/composables/usePageSeo';

usePageSeo();

const storedTheme = localStorage.getItem('theme');
const isDarkMode = ref(
  storedTheme ? storedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
);

const theme = reactive({
  isDarkMode,
  toggleTheme() {
    isDarkMode.value = !isDarkMode.value;
  },
});

function applyTheme(dark) {
  const image = dark ? images.nightBackground : images.dayBackground;
  document.body.style.backgroundImage = `url(${image})`;
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');

  const favicon = document.getElementById('favicon');
  if (favicon) {
    favicon.href = dark ? '/favicon-dark.png' : '/favicon-light.png';
  }
}

watch(isDarkMode, applyTheme, { immediate: true });
</script>

<style lang="scss">
.site {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.site::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.site.is-light::before {
  background: linear-gradient(180deg, rgba(231, 249, 255, 0.9) 0%, rgba(250, 250, 255, 0.94) 40%, rgba(223, 249, 255, 0.92) 100%);
}

.site.is-dark::before {
  background: linear-gradient(180deg, rgba(0, 18, 20, 0.9) 0%, rgba(0, 36, 41, 0.92) 100%);
}

.site > * {
  position: relative;
  z-index: 1;
}

main {
  flex: 1;
  width: min(1080px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 2.25rem 0 3.25rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.28s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.page-intro {
  max-width: 40rem;
  margin: 0 auto 2rem;
  text-align: center;
}

.page-intro p {
  margin-top: 0.45rem;
}

.panel,
.panel-light,
.panel-dark {
  border-radius: 0.9rem;
  padding: 1.35rem 1.5rem;
}

.panel-light {
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(116, 108, 247, 0.25);
  box-shadow: 0 12px 32px rgba(31, 38, 135, 0.12);
}

.panel-dark {
  background: rgba(0, 28, 32, 0.78);
  border: 1px solid rgba(115, 0, 255, 0.35);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
}
</style>
