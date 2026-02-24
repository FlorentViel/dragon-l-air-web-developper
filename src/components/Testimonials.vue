<template>
  <section class="testimonials" :class="theme?.isDarkMode ? 'testimonials-dark' : 'testimonials-light'">
    <h2 :class="theme?.isDarkMode ? 'h2-dark' : 'h2-light'" class="testimonials-title">Ils m'ont fait confiance</h2>
    <p class="testimonials-subtitle" :class="theme?.isDarkMode ? 'text-color-dark' : 'text-color-light'">
      Découvrez les retours de mes clients et partenaires
    </p>
    <div class="testimonials-grid">
      <article
        v-for="(testimonial, index) in testimonials"
        :key="index"
        class="testimonial-card"
        :class="theme?.isDarkMode ? 'card-dark' : 'card-light'"
      >
        <div class="testimonial-quote">
          <i class="fas fa-quote-left"></i>
        </div>
        <p class="testimonial-text">{{ testimonial.text }}</p>
        <div class="testimonial-author">
          <span class="author-name">{{ testimonial.name }}</span>
          <span class="author-role">{{ testimonial.role }}</span>
        </div>
      </article>
    </div>
    <p v-if="testimonials.length === 0" class="testimonials-empty" :class="theme?.isDarkMode ? 'text-color-dark' : 'text-color-light'">
      Les témoignages de mes clients seront bientôt disponibles. N'hésitez pas à me contacter pour discuter de votre projet !
    </p>
  </section>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  theme: { type: Object, default: () => ({ isDarkMode: false }) },
});

// Données de démonstration - à remplacer par de vrais témoignages
const testimonials = ref([
  {
    text: "Florent a créé un site web magnifique pour mon activité de doula. Professionnel, à l'écoute et réactif. Je recommande vivement !",
    name: "Nathalie",
    role: "Doula - Nathalite Doula 02",
  },
  // Ajoutez d'autres témoignages ici
]);
</script>

<style lang="scss" scoped>
.testimonials {
  padding: $spacing-3xl $spacing-xl;
  text-align: center;
}

.testimonials-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: $spacing-md;
}

.testimonials-subtitle {
  font-size: 1.125rem;
  margin-bottom: $spacing-2xl;
  opacity: 0.9;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: $spacing-xl;
  max-width: 1200px;
  margin: 0 auto;
}

.testimonial-card {
  padding: $spacing-xl;
  border-radius: $border-radius-lg;
  position: relative;
  text-align: left;
  transition: all $transition-duration ease;
  border: 1px solid rgba(116, 108, 247, 0.2);

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadowMedium;
  }

  &.card-light {
    background: rgba(255, 255, 255, 0.9);
    box-shadow: $shadowLight;
  }

  &.card-dark {
    background: rgba(51, 65, 85, 0.5);
    border-color: rgba(53, 64, 253, 0.3);
  }
}

.testimonial-quote {
  color: rgba(116, 108, 247, 0.4);
  font-size: 2rem;
  margin-bottom: $spacing-md;
}

.testimonial-text {
  font-style: italic;
  line-height: 1.7;
  margin-bottom: $spacing-lg;
  font-size: 1rem;

  .card-dark & {
    color: $textParagraphDark;
  }

  .card-light & {
    color: $textParagraph;
  }
}

.testimonial-author {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.author-name {
  font-weight: 700;
  color: $StartLightGradient;

  .card-dark & {
    color: $StartDarkGradient;
  }
}

.author-role {
  font-size: 0.875rem;
  opacity: 0.8;
}

.testimonials-empty {
  font-style: italic;
  max-width: 600px;
  margin: 0 auto;
  padding: $spacing-xl;
}
</style>
