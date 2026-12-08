<template>
  <footer class="footer" :class="theme.isDarkMode ? 'footer-dark' : 'footer-light'">
    <div class="footer-grid">
      <div>
        <p class="footer-brand" :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Dragon's Lair</p>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Développeur web freelance. Sites vitrines, e-commerce et visibilité sur les moteurs de recherche.
        </p>
      </div>
      <nav aria-label="Pied de page">
        <router-link
          v-for="item in navigation"
          :key="item.route"
          :to="{ name: item.route }"
          :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'"
        >
          {{ item.title }}
        </router-link>
        <router-link
          :to="{ name: 'privacy-policy' }"
          :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'"
        >
          Politique de confidentialité
        </router-link>
      </nav>
      <div :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
        <p><a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a></p>
        <p><a :href="contactInfo.phoneHref">{{ contactInfo.phoneDisplay }}</a></p>
      </div>
    </div>
    <p class="legal" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
      © {{ year }} {{ contactInfo.name }}. Tous droits réservés.
    </p>
  </footer>
</template>

<script setup>
import { navigation, contactInfo } from '@/data/site';

defineProps(['theme']);
const year = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.footer {
  margin-top: auto;
  padding: 1.75rem 1.25rem 1.25rem;
}

.footer-light {
  background: rgba(249, 254, 255, 0.9);
  border-top: 1px solid rgba(116, 108, 247, 0.3);
}

.footer-dark {
  background: rgba(0, 18, 20, 0.9);
  border-top: 1px solid rgba(51, 66, 255, 0.4);
}

.footer-grid {
  width: min(1080px, 100%);
  margin: 0 auto 0.85rem;
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 1rem;
}

.footer-brand {
  text-align: left !important;
  font-size: 1.05rem !important;
  margin-bottom: 0.25rem;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

a {
  text-decoration: none;
}

.legal {
  text-align: center;
  font-size: 0.8rem;
}

@media (max-width: 760px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
