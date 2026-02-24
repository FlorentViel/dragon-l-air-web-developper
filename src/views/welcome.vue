<template>
  <section id="welcome" class="section hero-section">
    <div class="hero-bg" aria-hidden="true">
      <div class="hero-particles"></div>
      <div class="hero-grid"></div>
    </div>
    <div class="content-block">
      <div
        id="content"
        class="hero-card"
        :class="theme.isDarkMode ? 'main-bloc-dark' : 'main-bloc-light'"
        ref="content"
      >
        <div class="hero-left">
          <div class="content-header">
            <h1
              :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'"
              class="content-title animate-text"
              :style="{ '--delay': '0.3s' }"
            >
              Dragon's Lair
            </h1>
            <h2
              :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'"
              class="content-subtitle animate-text"
              :style="{ '--delay': '0.5s' }"
            >
              Web Developer
            </h2>
          </div>
          
          <p
            :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'"
            class="animate-text text-style"
            :style="{ '--delay': '0.6s' }"
          >
            Passionné par le web avec une expertise en
            <strong class="highlight">front-end</strong> et
            <strong class="highlight">back-end</strong>.
          </p>

          <p
            :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'"
            class="animate-text text-description"
            :style="{ '--delay': '0.7s' }"
          >
            Je crée des expériences web modernes et performantes, en combinant créativité et technologies de pointe pour donner vie à vos projets digitaux.
          </p>

          <div class="quote-container animate-text" :style="{ '--delay': '0.8s' }">
            <blockquote class="quote">
              <span class="quote-mark">"</span>
              La technologie est au service de la créativité, et chaque projet est une nouvelle aventure.
              <span class="quote-mark">"</span>
            </blockquote>
          </div>
          
          <div class="button-container animate-text" :style="{ '--delay': '0.9s' }">
            <Button :to="{ name: 'contact' }" :theme="theme" size="lg" variant="primary">
              Discutons de votre projet
            </Button>
            <div class="cta-secondary">
              <Button :to="{ name: 'aboutMe' }" :theme="theme" size="md" variant="outline">
                À propos
              </Button>
              <Button :to="{ name: 'service' }" :theme="theme" size="md" variant="outline">
                Services
              </Button>
            </div>
          </div>

          <div class="social-links animate-text" :style="{ '--delay': '1s' }">
            <div class="social-icons">
              <a :href="socialLinks.github" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub">
                <i class="fab fa-github"></i>
              </a>
              <a :href="socialLinks.linkedin" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
                <i class="fab fa-linkedin"></i>
              </a>
              <button @click="copyEmail" class="social-link email-copy-btn" :class="{ 'copied': emailCopied }" aria-label="Copier l'email">
                <i :class="emailCopied ? 'fas fa-check' : 'fas fa-envelope'"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="hero-right animate-text" :style="{ '--delay': '0.5s' }">
          <div class="profile-picture-wrapper">
            <img
              id="profil_picture"
              :class="theme.isDarkMode ? 'photo-dark' : 'photo-light'"
              class="profile-picture"
              :src="theme.isDarkMode ? images.nightLogo : images.lightLogo"
              alt="Photo de profil Florent VIEVILLE"
            />
            <div class="profile-picture-glow"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="sections-wrapper">
      <Testimonials :theme="theme" />
      <FAQ :theme="theme" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useHead } from '@vueuse/head';
import { images } from '@/config/images';
import { socialLinks } from '@/config/social';
import Button from '@/components/Button.vue';
import Testimonials from '@/components/Testimonials.vue';
import FAQ from '@/components/FAQ.vue';

const props = defineProps(['theme', 'selectedSection']);
const content = ref(null);
const emailCopied = ref(false);

// Configuration SEO avec useHead
useHead({
  title: "Dragon's Lair Web Developer - Portfolio Florent VIEVILLE",
  meta: [
    {
      name: 'description',
      content: 'Développeur web freelance spécialisé dans la création de sites web sur mesure, e-commerce et référencement naturel. Expert Vue.js basé en France.'
    },
    {
      name: 'keywords',
      content: 'développeur web, freelance, création site internet, e-commerce, SEO, Vue.js, développement web'
    },
    {
      property: 'og:title',
      content: "Dragon's Lair Web Developer - Portfolio Florent VIEVILLE"
    },
    {
      property: 'og:description',
      content: 'Développeur web freelance spécialisé dans la création de sites web sur mesure, e-commerce et référencement naturel.'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:url',
      content: 'https://www.thedragonslairwebdeveloper.com'
    }
  ]
});



const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(socialLinks.email);
    emailCopied.value = true;
    
    // Reset après 2 secondes
    setTimeout(() => {
      emailCopied.value = false;
    }, 2000);
  } catch (err) {
    // Fallback pour les navigateurs plus anciens
    const textArea = document.createElement('textarea');
    textArea.value = socialLinks.email;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    
    emailCopied.value = true;
    setTimeout(() => {
      emailCopied.value = false;
    }, 2000);
  }
};

onMounted(() => {
  // Initialisation si nécessaire
});
</script>

<style lang="scss" scoped>
/* Animations */
.animate-text {
  opacity: 0;
  animation: slideInFromBottom 1s ease-out forwards;
  animation-delay: var(--delay);
}

@keyframes slideInFromBottom {
  0% {
    transform: translateY(30px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Hero background - effet parallax */
.hero-section {
  position: relative;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.hero-particles {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 20% 80%, rgba(116, 108, 247, 0.15) 0%, transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(0, 212, 255, 0.12) 0%, transparent 40%),
    radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.08) 0%, transparent 50%);
  animation: parallaxFloat 20s ease-in-out infinite;
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(116, 108, 247, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(116, 108, 247, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  opacity: 0.5;
}

.dark-mode .hero-particles {
  background-image: radial-gradient(circle at 20% 80%, rgba(116, 108, 247, 0.2) 0%, transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(0, 212, 255, 0.15) 0%, transparent 40%);
}

@keyframes parallaxFloat {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(2%, 2%); }
}

/* Welcome section */
#welcome {
  padding: $spacing-xl 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: $breakpoint-lg) {
    padding: $spacing-lg 0;
    min-height: auto;
  }

  @media (max-width: $breakpoint-md) {
    padding: $spacing-md 0;
  }
}

.content-block {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 $spacing-xl;

  @media (max-width: $breakpoint-md) {
    padding: 0 $spacing-md;
  }
}

/* Hero card - bloc unifié gauche/droite */
.hero-card {
  display: flex;
  align-items: center;
  gap: $spacing-3xl;
  padding: $spacing-3xl;
  border-radius: $border-radius-xl;
  backdrop-filter: blur(20px);
  box-shadow: $shadowHeavy;
  position: relative;
  overflow: hidden;
  min-height: 500px;
  /* Bordure via ::before (gradient) - pas de border solide pour éviter doublon */
  border: none;

  /* ::before = bordure gradient (remplace border-color) */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: $border-radius-xl;
    padding: 2px;
    background: $gradientLightPrimary;
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    z-index: 0;
  }

  .main-bloc-light & {
    background: rgba(255, 255, 255, 0.92);
  }

  .main-bloc-dark & {
    background: rgba(30, 41, 59, 0.92);

    &::before {
      background: $gradientDarkPrimary;
    }
  }

  @media (max-width: $breakpoint-lg) {
    flex-direction: column;
    gap: $spacing-2xl;
    min-height: auto;
    padding: $spacing-2xl;
  }

  @media (max-width: $breakpoint-md) {
    padding: $spacing-xl;
    gap: $spacing-xl;
  }
}

.hero-left {
  flex: 1;
  min-width: 0;
  text-align: left;
  position: relative;
  z-index: 1;

  @media (max-width: $breakpoint-lg) {
    text-align: center;
    order: 1;
  }
}

.hero-right {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;

  @media (max-width: $breakpoint-lg) {
    order: 0;
  }
}

/* Profile picture */
.profile-picture-wrapper {
  position: relative;
  flex-shrink: 0;
  border-radius: 50%;
  padding: 8px;
  transition: all $transition-duration ease;
}

.main-bloc-light .profile-picture-wrapper {
  background: $gradientLightPrimary;
  box-shadow: $shadowGlow;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadowGlow, 0 20px 40px rgba(116, 108, 247, 0.3);
  }
}

.main-bloc-dark .profile-picture-wrapper {
  background: $gradientDarkPrimary;
  box-shadow: $shadowGlowDark;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadowGlowDark, 0 20px 40px rgba(53, 64, 253, 0.4);
  }
}

.profile-picture {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  transition: transform $transition-duration ease;
  
  &:hover {
    transform: scale(1.02);
  }
  
  @media (max-width: $breakpoint-xl) {
    width: 180px;
    height: 180px;
  }
  
  @media (max-width: $breakpoint-lg) {
    width: 160px;
    height: 160px;
  }
  
  @media (max-width: $breakpoint-md) {
    width: 140px;
    height: 140px;
  }
}

.profile-picture-glow {
  position: absolute;
  top: -20px;
  left: -20px;
  right: -20px;
  bottom: -20px;
  border-radius: 50%;
  filter: blur(30px);
  z-index: -1;
  animation: pulse 4s ease-in-out infinite;
}

.main-bloc-light .profile-picture-glow {
  background: $gradientLightPrimary;
  opacity: 0.15;
}

.main-bloc-dark .profile-picture-glow {
  background: $gradientDarkPrimary;
  opacity: 0.25;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.15;
    transform: scale(1);
  }
  50% {
    opacity: 0.3;
    transform: scale(1.15);
  }
}

.content-header {
  margin-bottom: $spacing-lg;
}

.content-title {
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 900;
  margin-bottom: $spacing-sm;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.h1-light.content-title {
  background: $gradientLightPrimary;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.h1-dark.content-title {
  background: $gradientDarkPrimary;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.content-subtitle {
  font-size: clamp(1.75rem, 4.5vw, 3rem);
  font-weight: 600;
  margin-bottom: $spacing-lg;
  line-height: 1.2;
}

.h2-light.content-subtitle {
  color: $textSecondaryLight;
}

.h2-dark.content-subtitle {
  color: $textSecondaryDark;
}

.text-style {
  font-size: 1.125rem;
  line-height: 1.7;
  margin-bottom: $spacing-md;
}

.text-description {
  font-size: 1rem;
  line-height: 1.65;
  margin-bottom: $spacing-lg;
  opacity: 0.95;
}

/* Couleurs texte - light/dark via classes dynamiques */
.main-bloc-light .text-color-light.text-style,
.main-bloc-light .text-color-light.text-description {
  color: $textPrimaryLight;
}

.main-bloc-dark .text-color-dark.text-style,
.main-bloc-dark .text-color-dark.text-description {
  color: $textPrimaryDark;
}

.quote-container {
  margin: $spacing-lg 0;
  padding: $spacing-lg;
  border-left: 4px solid $StartLightGradient;
  background: rgba(116, 108, 247, 0.06);
  border-radius: 0 $border-radius $border-radius 0;
}

.main-bloc-dark .quote-container {
  border-left-color: $StartDarkGradient;
  background: rgba(53, 64, 253, 0.08);
}

.quote {
  font-style: italic;
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.6;
  margin: 0;
}

.main-bloc-light .quote {
  color: $textParagraph;
}

.main-bloc-dark .quote {
  color: $textParagraphDark;
}

.quote-mark {
  font-size: 1.5rem;
  font-weight: 700;
  opacity: 0.5;
}

.highlight {
  font-weight: 700;
}

.main-bloc-light .highlight {
  color: $StartLightGradient;
}

.main-bloc-dark .highlight {
  color: $StartDarkGradient;
}

/* Button container */
.button-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;

  .cta-secondary {
    display: flex;
    gap: $spacing-md;
    flex-wrap: wrap;
  }
  
  @media (max-width: $breakpoint-lg) {
    align-items: center;
    
    .cta-secondary {
      justify-content: center;
    }
  }
}

/* Social links */
.social-links {
  margin-top: $spacing-md;
}

.social-icons {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
  
  @media (max-width: $breakpoint-lg) {
    justify-content: center;
  }
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  text-decoration: none;
  border-radius: $border-radius;
  transition: all $transition-duration ease;
}

.main-bloc-light .social-link {
  color: $textSecondaryLight;
  background: rgba(116, 108, 247, 0.08);
  border: 1px solid rgba(116, 108, 247, 0.2);
  
  &:hover {
    color: $StartLightGradient;
    background: rgba(116, 108, 247, 0.15);
    border-color: rgba(116, 108, 247, 0.35);
    transform: translateY(-2px);
    box-shadow: $shadowLight;
  }
}

.main-bloc-dark .social-link {
  color: $textSecondaryDark;
  background: rgba(53, 64, 253, 0.08);
  border: 1px solid rgba(53, 64, 253, 0.25);
  
  &:hover {
    color: $StartDarkGradient;
    background: rgba(53, 64, 253, 0.15);
    border-color: rgba(53, 64, 253, 0.5);
    transform: translateY(-2px);
    box-shadow: $shadowLight;
  }
}

.social-link i {
  font-size: 1.25rem;
}

/* Email copy button styles */
.email-copy-btn {
  cursor: pointer;
  border: none;
  transition: all $transition-duration ease;
}

.main-bloc-light .email-copy-btn {
  color: $textSecondaryLight;
  background: rgba(116, 108, 247, 0.08);
  border: 1px solid rgba(116, 108, 247, 0.2);
  
  &:hover {
    color: $StartLightGradient;
    background: rgba(116, 108, 247, 0.15);
    transform: translateY(-2px);
    box-shadow: $shadowLight;
  }
  
  &.copied {
    color: $success;
    background: rgba(16, 185, 129, 0.12);
    border-color: rgba(16, 185, 129, 0.3);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
  }
}

.main-bloc-dark .email-copy-btn {
  color: $textSecondaryDark;
  background: rgba(53, 64, 253, 0.08);
  border: 1px solid rgba(53, 64, 253, 0.25);
  
  &:hover {
    color: $StartDarkGradient;
    background: rgba(53, 64, 253, 0.15);
    transform: translateY(-2px);
    box-shadow: $shadowLight;
  }
  
  &.copied {
    color: #34d399;
    background: rgba(52, 211, 153, 0.12);
    border-color: rgba(52, 211, 153, 0.3);
  }
}

/* Sections Témoignages + FAQ - continuité visuelle avec le hero */
.sections-wrapper {
  width: 100%;
  max-width: 1200px;
  margin: $spacing-2xl auto 0;
  padding: $spacing-2xl $spacing-xl;
  position: relative;
  z-index: 1;
  border-radius: $border-radius-xl;
  backdrop-filter: blur(20px);
  box-shadow: $shadowLight;
  overflow: hidden;
  border: none;
  background: rgba(255, 255, 255, 0.6);

  /* ::before = bordure gradient (comme hero-card) */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: $border-radius-xl;
    padding: 2px;
    background: $gradientLightPrimary;
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    z-index: 0;
  }

  @media (max-width: $breakpoint-md) {
    padding: $spacing-xl $spacing-md;
    margin-top: $spacing-xl;
  }
}

.dark-mode .sections-wrapper {
  background: rgba(30, 41, 59, 0.5);

  &::before {
    background: $gradientDarkPrimary;
  }
}

/* Responsive adjustments */
@media (max-width: $breakpoint-lg) {
  #welcome {
    padding: $spacing-xl 0;
  }
}

@media (max-width: $breakpoint-md) {
  #welcome {
    padding: $spacing-lg 0;
  }
  
  .button-container {
    width: 100%;
  }
}
</style>