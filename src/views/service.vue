<template>
  <section>
    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Services</h1>
      <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
        De la vitrine à la boutique en ligne, je construis des sites sur mesure et je peux les faire vivre ensuite :
        visibilité, mises à jour et support.
      </p>
    </header>

    <div class="cards">
      <article
        v-for="service in serviceData"
        :key="service.id"
        class="card"
        :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'"
      >
        <span class="icon" :class="theme.isDarkMode ? 'icon-dark' : 'icon-light'">
          <font-awesome-icon :icon="['fas', service.icon]" />
        </span>
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">{{ service.title }}</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ service.shortDescription }}</p>
        <ul :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          <li v-for="feature in service.features.slice(0, 3)" :key="feature">{{ feature }}</li>
        </ul>
        <router-link
          class="more"
          :to="{ name: 'ServiceDetail', params: { id: service.id } }"
          :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'"
        >
          En savoir plus
        </router-link>
      </article>
    </div>
  </section>
</template>

<script setup>
import { serviceData } from '@/data/services';

defineProps(['theme']);
</script>

<style lang="scss" scoped>
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.1rem;
  align-items: stretch;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  min-height: 100%;
}

.card h2 {
  text-align: left;
}

.card p {
  margin: 0;
}

ul {
  margin: 0;
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
}

.more {
  margin-top: auto;
  align-self: flex-start;
  text-decoration: none;
  font-weight: 600;
}

.icon {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 0.6rem;
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 0.95rem;
}

.icon-light { background: $borderLightGardient; }
.icon-dark { background: $borderDarkGardient; }

@media (max-width: 720px) {
  .cards { grid-template-columns: 1fr; }
}
</style>
