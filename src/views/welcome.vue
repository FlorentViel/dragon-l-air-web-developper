<template>
  <div>
    <section class="hero">
      <img
        class="hero-logo"
        :src="theme.isDarkMode ? images.nightLogo : images.lightLogo"
        alt="Logo Dragon's Lair"
      />
      <div>
        <p class="eyebrow" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Florent Vieville · développeur web freelance
        </p>
        <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Dragon's Lair</h1>
        <p class="lead" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Sites vitrines, boutiques en ligne et référencement, conçus pour les entreprises,
          les indépendants et les entrepreneurs qui veulent présenter leur activité.
        </p>
        <div class="actions">
          <Button :to="{ name: 'service' }" :theme="theme">Voir les services</Button>
          <Button :to="{ name: 'contact' }" :theme="theme">Me contacter</Button>
        </div>
      </div>
    </section>

    <section class="block">
      <div class="section-head">
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Ce que je propose</h2>
        <router-link :to="{ name: 'service' }" :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'">
          Tous les services
        </router-link>
      </div>
      <div class="cards">
        <router-link
          v-for="service in serviceData"
          :key="service.id"
          class="card"
          :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'"
          :to="{ name: 'ServiceDetail', params: { id: service.id } }"
        >
          <span class="icon" :class="theme.isDarkMode ? 'icon-dark' : 'icon-light'">
            <font-awesome-icon :icon="['fas', service.icon]" />
          </span>
          <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'">{{ service.title }}</h3>
          <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ service.shortDescription }}</p>
        </router-link>
      </div>
    </section>

    <section class="split" :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
      <img class="portrait" src="@/assets/images/pictures/photo-profil-removebg.png" alt="Portrait de Florent Vieville" />
      <div>
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Un interlocuteur à l'écoute</h2>
        <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          Je démarre mon activité de développeur web freelance. Je construis les outils pour travailler
          à mon compte et je continue d'apprendre. Calme, curieux et à l'écoute, j'accompagne celles
          et ceux qui ont besoin d'un site pour mettre en avant leurs activités, leurs produits ou leurs services.
        </p>
        <Button :to="{ name: 'aboutMe' }" :theme="theme">En savoir plus</Button>
      </div>
    </section>

    <section class="block">
      <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Comment je travaille</h2>
      <ol class="steps">
        <li v-for="(step, index) in steps" :key="step.title" :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
          <span class="step-index">0{{ index + 1 }}</span>
          <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'">{{ step.title }}</h3>
          <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <Testimonials :theme="theme" />
    <FAQ :theme="theme" />
  </div>
</template>

<script setup>
import { images } from '@/config/images';
import { serviceData } from '@/data/services';
import Button from '@/components/Button.vue';
import Testimonials from '@/components/Testimonials.vue';
import FAQ from '@/components/FAQ.vue';

defineProps(['theme']);

const steps = [
  { title: 'Échange', text: 'On clarifie votre activité, vos pages et ce que le site doit permettre.' },
  { title: 'Conception', text: 'Je propose une structure claire, lisible sur mobile comme sur ordinateur.' },
  { title: 'Développement', text: 'Le site est construit sur mesure, avec les contenus et les formulaires dont vous avez besoin.' },
  { title: 'Mise en ligne', text: 'Je livre le site, je vérifie les bases du référencement et je reste disponible ensuite.' },
];
</script>

<style lang="scss" scoped>
.hero {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 1.25rem;
  align-items: center;
  margin-bottom: 2.75rem;
}

.hero-logo {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  object-fit: cover;
}

.eyebrow {
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.75rem;
  margin-bottom: 0.3rem;
}

.hero h1 {
  text-align: left;
}

.lead {
  max-width: 38rem;
  margin: 0.45rem 0 0.9rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.block {
  margin-top: 2.5rem;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
}

.section-head h2,
.block > h2 {
  text-align: left;
}

.cards,
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0.65rem 0 0;
}

.card {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-height: 100%;
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
}

.card h3,
.steps h3 {
  text-align: left;
}

.icon {
  width: 2rem;
  height: 2rem;
  border-radius: 0.55rem;
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 0.85rem;
}

.icon-light { background: $borderLightGardient; }
.icon-dark { background: $borderDarkGardient; }

.split {
  margin-top: 2.5rem;
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 1rem;
  align-items: center;
}

.portrait {
  width: 120px;
  height: auto;
}

.split h2 {
  text-align: left;
}

.split p {
  margin: 0.4rem 0 0.75rem;
}

.step-index {
  font-weight: 700;
  color: $EndLightGradient;
}

@media (max-width: 900px) {
  .cards,
  .steps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 700px) {
  .hero,
  .split {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .hero h1,
  .section-head h2,
  .block > h2,
  .split h2,
  .card h3,
  .steps h3 {
    text-align: center;
  }

  .section-head {
    flex-direction: column;
    align-items: center;
  }

  .cards,
  .steps {
    grid-template-columns: 1fr;
  }

  .lead {
    margin-left: auto;
    margin-right: auto;
  }

  .actions {
    justify-content: center;
  }
}
</style>
