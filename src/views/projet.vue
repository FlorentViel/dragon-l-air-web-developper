<template>
  <section>
    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Projets</h1>
      <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
        Quelques réalisations personnelles. Cette page s'enrichira au fil des sites livrés.
      </p>
    </header>

    <div class="cards">
      <article
        v-for="project in projects"
        :key="project.title"
        class="card"
        :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'"
      >
        <img :src="project.image" :alt="project.title" />
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">{{ project.title }}</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ project.text }}</p>
        <router-link
          v-if="project.to"
          :to="project.to"
          :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'"
        >
          Voir le site
        </router-link>
      </article>
    </div>
  </section>
</template>

<script setup>
import homePreview from '@/assets/images/pictures/image-Page-Accueil.webp';
import sitePreview from '@/assets/images/pictures/site_vitrine.png';

defineProps(['theme']);

const projects = [
  {
    title: "Page d'accueil personnalisée",
    text: "Projet personnel : une page d'accueil avec l'heure intégrée, pensée comme un écran de démarrage.",
    image: homePreview,
  },
  {
    title: "Dragon's Lair",
    text: "Ce portfolio présente mon activité de développeur web freelance, les services proposés et un moyen de contact.",
    image: sitePreview,
    to: { name: 'home' },
  },
];
</script>

<style lang="scss" scoped>
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.1rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.card h2 {
  text-align: left;
}

.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 0.65rem;
}

@media (max-width: 720px) {
  .cards { grid-template-columns: 1fr; }
}
</style>
