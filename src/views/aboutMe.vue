<template>
  <section>
    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">À propos</h1>
      <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
        Florent Vieville, développeur web freelance. Je conçois des sites pour présenter une activité, des produits ou des services.
      </p>
    </header>

    <div class="intro" :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
      <img src="@/assets/images/pictures/photo-profil-removebg.png" alt="Portrait de Florent Vieville" />
      <div>
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Qui suis-je ?</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Je commence mon activité de développeur web à mon compte. J'ai mis en place les outils pour travailler
          en indépendant et je continue à développer mes compétences. D'un naturel calme, à l'écoute et curieux,
          je m'adresse aux entreprises, aux entrepreneurs et aux indépendants qui veulent un site clair pour
          mettre en avant ce qu'ils font.
        </p>
      </div>
    </div>

    <div class="grid">
      <article :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Ce que je réalise</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Des sites vitrines, des boutiques en ligne, le référencement naturel et la maintenance.
          Chaque projet part de votre activité : les pages utiles, un parcours simple, et un site lisible sur téléphone.
        </p>
      </article>
      <article :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Ma façon de travailler</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          On échange d'abord sur le besoin. Je propose ensuite une structure, je développe le site,
          puis je le mets en ligne. Vous gardez un interlocuteur unique, du premier message jusqu'au suivi.
        </p>
      </article>
    </div>

    <h2 class="skills-title" :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Compétences</h2>
    <ul class="skills">
      <li v-for="skill in skills" :key="skill.name" :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
        <img :src="skill.src" :alt="skill.name" />
        <span :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ skill.name }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { skills } from '@/data/skills';

defineProps(['theme']);
</script>

<style lang="scss" scoped>
.intro {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 1rem;
  align-items: center;
  margin-bottom: 0.75rem;
}

.intro img {
  width: 120px;
  height: auto;
  margin: 0 auto;
}

.intro h2,
.grid h2,
.skills-title {
  text-align: left;
}

.intro p,
.grid p {
  margin-top: 0.4rem;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.skills-title {
  margin: 1.5rem 0 0.65rem;
}

.skills {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.6rem;
}

.skills li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
}

.skills img {
  width: 36px;
  height: 36px;
  object-fit: contain;
  background: #fff;
  border-radius: 0.45rem;
  padding: 0.25rem;
}

@media (max-width: 800px) {
  .intro,
  .grid,
  .skills {
    grid-template-columns: 1fr 1fr;
  }

  .intro {
    justify-items: center;
    text-align: center;
  }

  .intro h2,
  .grid h2,
  .skills-title {
    text-align: center;
  }
}

@media (max-width: 520px) {
  .grid,
  .skills {
    grid-template-columns: 1fr;
  }
}
</style>
