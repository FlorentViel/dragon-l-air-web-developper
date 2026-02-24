<template>
  <section class="faq" :class="theme?.isDarkMode ? 'faq-dark' : 'faq-light'">
    <h2 :class="theme?.isDarkMode ? 'h2-dark' : 'h2-light'" class="faq-title">Questions fréquentes</h2>
    <p class="faq-subtitle" :class="theme?.isDarkMode ? 'text-color-dark' : 'text-color-light'">
      Retrouvez les réponses aux questions les plus courantes
    </p>
    <div class="faq-list">
      <div
        v-for="(item, index) in faqItems"
        :key="index"
        class="faq-item"
        :class="{ active: openIndex === index }"
        @click="toggleItem(index)"
      >
        <button class="faq-question" :class="theme?.isDarkMode ? 'faq-dark' : 'faq-light'">
          <span>{{ item.question }}</span>
          <i class="fas fa-chevron-down" :class="{ rotate: openIndex === index }"></i>
        </button>
        <Transition name="faq-answer">
          <div v-show="openIndex === index" class="faq-answer">
            <p :class="theme?.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ item.answer }}</p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  theme: { type: Object, default: () => ({ isDarkMode: false }) },
});

const openIndex = ref(null);

const faqItems = ref([
  {
    question: "Quels sont les délais de réalisation d'un site web ?",
    answer: "Les délais varient selon la complexité du projet. Un site vitrine simple peut être livré en 2 à 4 semaines, tandis qu'un site e-commerce ou un projet plus complexe peut prendre 6 à 12 semaines. Un planning détaillé vous sera proposé dans le cahier des charges.",
  },
  {
    question: "Quel est le coût d'un site internet ?",
    answer: "Chaque projet est unique. Les tarifs dépendent des fonctionnalités demandées, du design et du contenu. Je propose des devis personnalisés après une étude de vos besoins. N'hésitez pas à me contacter pour une estimation gratuite.",
  },
  {
    question: "Proposez-vous la maintenance après la livraison ?",
    answer: "Oui, je propose des formules de maintenance et support technique pour assurer le bon fonctionnement de votre site : mises à jour de sécurité, sauvegardes, corrections et évolutions. Ces services peuvent être inclus dans un forfait mensuel.",
  },
  {
    question: "Mon site sera-t-il optimisé pour le référencement (SEO) ?",
    answer: "Absolument. Tous mes sites sont conçus avec les bonnes pratiques SEO en tête : structure sémantique, balises meta, performances optimisées. Je peux également proposer des services de référencement naturel dédiés pour améliorer votre visibilité.",
  },
  {
    question: "Travaillez-vous avec des CMS comme WordPress ?",
    answer: "Je me spécialise dans le développement sur mesure avec Vue.js, ce qui offre des performances et une expérience utilisateur optimales. Pour des besoins spécifiques en CMS, je peux adapter ma proposition. Discutons de votre projet !",
  },
]);

const toggleItem = (index) => {
  openIndex.value = openIndex.value === index ? null : index;
};
</script>

<style lang="scss" scoped>
.faq {
  padding: $spacing-3xl $spacing-xl;
  max-width: 800px;
  margin: 0 auto;
}

.faq-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  text-align: center;
  margin-bottom: $spacing-md;
}

.faq-subtitle {
  text-align: center;
  margin-bottom: $spacing-2xl;
  font-size: 1.125rem;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.faq-item {
  border-radius: $border-radius-lg;
  overflow: hidden;
  border: 1px solid rgba(116, 108, 247, 0.2);
  transition: all $transition-duration ease;

  &:hover {
    border-color: rgba(116, 108, 247, 0.4);
  }

  &.active {
    border-color: rgba(116, 108, 247, 0.5);
    box-shadow: $shadowLight;
  }

  .faq-dark & {
    border-color: rgba(53, 64, 253, 0.3);
  }
}

.faq-question {
  width: 100%;
  padding: $spacing-lg $spacing-xl;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: $spacing-md;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 1.125rem;
  font-weight: 600;
  text-align: left;
  transition: all $transition-duration ease;

  &.faq-light {
    color: $textPrimaryLight;

    &:hover {
      background: rgba(116, 108, 247, 0.08);
    }
  }

  &.faq-dark {
    color: $textPrimaryDark;

    &:hover {
      background: rgba(53, 64, 253, 0.1);
    }
  }

  i {
    flex-shrink: 0;
    transition: transform 0.3s ease;

    &.rotate {
      transform: rotate(180deg);
    }
  }
}

.faq-answer {
  padding: $spacing-lg $spacing-xl $spacing-xl;

  p {
    line-height: 1.7;
    font-size: 1rem;
    margin: 0;
  }
}

.faq-answer-enter-active,
.faq-answer-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.faq-answer-enter-from,
.faq-answer-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
