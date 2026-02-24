<template>
  <section id="service" key="service" class="service-container">
    <div class="service-content" :class="theme.isDarkMode ? 'main-bloc-dark' : 'main-bloc-light'">

      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'" class="service-title">Mes services</h1>

      <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="service-subtitle">Mes compétences</h2>



      <p :class="theme.isDarkMode ? 'text-primary-dark' : 'text-primary-light'" class="service-description">
        En tant que développeur web passionné, je propose une gamme complète de services pour répondre à vos besoins numériques. De la conception de sites vitrines élégants à la création de boutiques en ligne performantes, je m'engage à fournir des solutions sur mesure qui reflètent votre vision et atteignent vos objectifs commerciaux.
      </p>
      <div class="service-cards">
        <router-link :to="{ name: 'ServiceDetail', params: { id: 'site-vitrine' }}" class="service-card" :class="theme.isDarkMode ? 'card-style-dark' : 'card-style-light'">
          <img :class="theme.isDarkMode ? 'img-size-dark' : 'img-size-light'" src="./../assets/images/pictures/site_vitrine.png" class="card-image" alt="Site internet">
          <div class="card-body">
            <h3 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="card-title">Création de site internet</h3>
            <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="card-text">Je conçois des sites web modernes, responsives et optimisés pour tous les appareils, en mettant l'accent sur l'expérience utilisateur et le design attractif.</p>
          </div>                
        </router-link>

        <router-link :to="{ name: 'ServiceDetail', params: { id: 'e-commerce' }}" class="service-card" :class="theme.isDarkMode ? 'card-style-dark' : 'card-style-light'">
          <img :class="theme.isDarkMode ? 'img-size-dark' : 'img-size-light'" src="./../assets/images/logos/logo-site/technologie.png" class="card-image" alt="Site E-commerce">
          <div class="card-body">
            <h3 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="card-title">Site E-commerce</h3>
            <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="card-text">Je développe des boutiques en ligne sécurisées et intuitives, intégrant des fonctionnalités avancées pour une expérience d'achat fluide et agréable.</p>
          </div>                
        </router-link>

        <router-link :to="{ name: 'ServiceDetail', params: { id: 'referencement' }}" class="service-card" :class="theme.isDarkMode ? 'card-style-dark' : 'card-style-light'">
          <img :class="theme.isDarkMode ? 'img-size-dark' : 'img-size-light'" src="./../assets/images/logos/logo-site/technologie.png" class="card-image" alt="Maintenance et support">
          <div class="card-body">
            <h3 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="card-title">Référencement naturel</h3>
            <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="card-text">Je optimise vos sites web pour les moteurs de recherche, en utilisant des techniques de référencement naturel (SEO) avancées, pour augmenter leur visibilité et leur trafic organique.</p>
          </div>                
        </router-link>

        <router-link :to="{ name: 'ServiceDetail', params: { id: 'maintenance' }}" class="service-card" :class="theme.isDarkMode ? 'card-style-dark' : 'card-style-light'">
          <img :class="theme.isDarkMode ? 'img-size-dark' : 'img-size-light'" src="./../assets/images/logos/logo-site/technologie.png" class="card-image" alt="Maintenance et support">
          <div class="card-body">
            <h3 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="card-title">Maintenance et support</h3>
            <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="card-text">J'offre des services de maintenance continue et de support technique pour garantir la performance et la sécurité de votre site web à long terme.</p>
          </div>                
        </router-link>
      </div>

      <div class="work-container">
        <div class="work-header">
          <img src="./../assets/images/pictures/work.png" class="work-image" alt="Ma façon de travailler">
          <div class="work-intro">
            <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'" class="work-title">Ma façon de travailler</h2>
            <p :class="theme.isDarkMode ? 'text-primary-dark' : 'text-primary-light'" class="work-description">
              Je suis un développeur web passionné par la création de sites web performants et esthétiques. Je m'engage à fournir des solutions sur mesure qui reflètent votre vision et atteignent vos objectifs commerciaux.
            </p>
          </div>
        </div>
        
        <div class="work-process">
          <div class="process-step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Prise de contact et écoute</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Analyse de votre projet et de vos objectifs. Compréhension de votre vision et de vos contraintes. Évaluation de la faisabilité technique.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Étude des besoins</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Audit de votre situation actuelle. Définition des fonctionnalités requises. Identification des technologies adaptées.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Cahier des charges</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Rédaction d'un document détaillé. Spécifications techniques précises. Planning de réalisation et budget.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Validation du projet</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Présentation du cahier des charges. Ajustements selon vos retours. Validation finale et signature du devis.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">5</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Maquettage et design</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Création de wireframes et maquettes visuelles. Design responsive pour tous les appareils. Validation des maquettes avec vous.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">6</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Développement</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Mise en page visuelle du site. Intégration des fonctionnalités. Optimisation des performances et tests.
              </p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">7</div>
            <div class="step-content">
              <h3 :class="theme.isDarkMode ? 'h3-dark' : 'h3-light'" class="step-title">Mise en ligne</h3>
              <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'" class="step-description">
                Configuration de l'hébergement. Mise en production. Formation à l'utilisation et support post-livraison.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps(['theme', 'changeSection']);
</script>

<style lang="scss" scoped>
@import '@/assets/styles/_utils.scss';
@import '@/assets/styles/_functions.scss';
@import '@/assets/styles/_variables.scss';
@import '@/assets/styles/_global-text.scss';
@import '@/assets/styles/_media-queries.scss';

#service {
  margin-bottom: $spacing-3xl;
  margin-top: $spacing-lg;
}

.service-container {
  @include flex-center;
  @include flex-direction(column);
  width: 90vw;
  margin: 0 auto;
  padding: $spacing-2xl $spacing-xl;
  
  @media (max-width: $breakpoint-lg) {
    width: 95vw;
    padding: $spacing-xl $spacing-lg;
  }
  
  @media (max-width: $breakpoint-md) {
    width: 98vw;
    padding: $spacing-lg $spacing-md;
  }
}

.service-title {
  @include title-size-h1;
  margin: $spacing-xl 0;
  text-align: center;
}

.service-subtitle {
  @include title-size-h2;
  margin: $spacing-xl 0;
  text-align: center;
}

.service-content {
  @include flex-center;
  @include flex-direction(column);
  width: 80%;
  margin: 0 auto;
  padding: $spacing-2xl;
  backdrop-filter: blur(20px);
  border-radius: $border-radius-xl;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
  
  /* Effet de bordure lumineuse */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: $border-radius-xl;
    padding: 2px;
    background: $gradientLightPrimary;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    opacity: 0.3;
    transition: opacity $transition-duration ease;
    pointer-events: none !important;
    z-index: -1;
  }
  
  &:hover::before {
    opacity: 0.6;
  }
  
  .main-bloc-light & {
    background: rgba(255, 255, 255, 0.95);
    box-shadow: $shadowMedium;
    
    &::before {
      background: $gradientLightPrimary;
    }
  }
  
  .main-bloc-dark & {
    background: rgba(30, 41, 59, 0.95);
    box-shadow: $shadowMedium;
    
    &::before {
      background: $gradientDarkPrimary;
    }
  }
  
  @media (max-width: $breakpoint-lg) {
    padding: $spacing-xl;
  }
  
  @media (max-width: $breakpoint-md) {
    padding: $spacing-lg;
  }
}

.service-description {
  text-align: center;
  width: 80%;
  margin: $spacing-lg 0 $spacing-xl 0;
  font-size: 1.125rem;
  line-height: 1.7;
  color: $textPrimaryLight;
  
  .main-bloc-dark & {
    color: $textPrimaryDark;
  }
  
  @media (max-width: $breakpoint-md) {
    font-size: 1rem;
    line-height: 1.6;
  }
}

.service-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: $spacing-xl;
  padding: $spacing-xl 0;
  width: 80%;
  
  @media (max-width: $breakpoint-lg) {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-lg;
  }
  
  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
    gap: $spacing-md;
  }
}

.service-card {
  @include border-radius($border-radius-lg);
  padding: $spacing-xl;
  transition: all $transition-duration ease-in-out;
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  text-decoration: none;
  display: block;
  cursor: pointer !important;
  pointer-events: auto !important;
  z-index: 10;
  
  /* Effet de bordure lumineuse */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: $border-radius-lg;
    padding: 1px;
    background: $gradientLightSecondary;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    opacity: 0.2;
    transition: opacity $transition-duration ease;
    pointer-events: none !important;
    z-index: -1;
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadowHeavy;
    
    &::before {
      opacity: 0.5;
    }
  }
  
  .card-style-light & {
    background: rgba(255, 255, 255, 0.9);
    box-shadow: $shadowLight;
    
    &::before {
      background: $gradientLightSecondary;
    }
  }
  
  .card-style-dark & {
    background: rgba(51, 65, 85, 0.9);
    box-shadow: $shadowLight;
    
    &::before {
      background: $gradientDarkSecondary;
    }
  }
}

.card-image {
  width: 80%;
  height: 200px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: $spacing-md;
  object-fit: contain;
  background: rgba(255, 255, 255, 0.05);
  @include border-radius($border-radius);
  margin-bottom: $spacing-lg;
  transition: all $transition-duration ease;
  
  &:hover {
    border-color: rgba(116, 108, 247, 0.4);
    transform: scale(1.02);
    background: rgba(255, 255, 255, 0.1);
  }
  
  @media (max-width: $breakpoint-lg) {
    height: 180px;
  }
  
  @media (max-width: $breakpoint-md) {
    height: 160px;
  }
}

.card-body {
  padding: 0;
}

.card-title {
  margin: $spacing-md 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: $textPrimaryLight;
  
  .main-bloc-dark & {
    color: $textPrimaryDark;
  }
  
  @media (max-width: $breakpoint-md) {
    font-size: 1.25rem;
  }
}

.card-text {
  margin: $spacing-sm 0;
  line-height: 1.6;
  color: $textParagraph;
  
  .main-bloc-dark & {
    color: $textParagraphDark;
  }
  
  @media (max-width: $breakpoint-md) {
    font-size: 0.95rem;
  }
}

.work-container {
  @include flex-center;
  @include flex-direction(column);
  gap: $spacing-2xl;
  width: 80%;
  margin: $spacing-2xl auto 0;
  padding: $spacing-2xl;
  backdrop-filter: blur(20px);
  border-radius: $border-radius-xl;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
  
  /* Effet de bordure lumineuse */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: $border-radius-xl;
    padding: 2px;
    background: $gradientLightSecondary;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    opacity: 0.3;
    transition: opacity $transition-duration ease;
    pointer-events: none !important;
    z-index: -1;
  }
  
  .main-bloc-light & {
    background: rgba(255, 255, 255, 0.95);
    box-shadow: $shadowMedium;
    
    &::before {
      background: $gradientLightSecondary;
    }
  }
  
  .main-bloc-dark & {
    background: rgba(30, 41, 59, 0.95);
    box-shadow: $shadowMedium;
    
    &::before {
      background: $gradientDarkSecondary;
    }
  }
  
  @media (max-width: $breakpoint-lg) {
    padding: $spacing-xl;
    gap: $spacing-xl;
  }
  
  @media (max-width: $breakpoint-md) {
    padding: $spacing-lg;
    gap: $spacing-lg;
  }
}

.work-header {
  @include flex-center;
  gap: $spacing-xl;
  width: 100%;
  
  @media (max-width: $breakpoint-lg) {
    @include flex-direction(column);
    text-align: center;
  }
}

.work-image {
  width: 200px;
  height: 200px;
  object-fit: contain;
  border-radius: $border-radius-lg;
  border: 2px solid rgba(255, 255, 255, 0.2);
  padding: $spacing-md;
  background: rgba(255, 255, 255, 0.05);
  transition: all $transition-duration ease;
  
  &:hover {
    transform: scale(1.05);
    border-color: rgba(116, 108, 247, 0.4);
  }
  
  @media (max-width: $breakpoint-lg) {
    width: 150px;
    height: 150px;
  }
  
  @media (max-width: $breakpoint-md) {
    width: 120px;
    height: 120px;
  }
}

.work-intro {
  flex: 1;
  @include flex-direction(column);
  gap: $spacing-md;
}

.work-title {
  @include title-size-h2;
  margin-bottom: $spacing-md;
  text-align: left;
  
  @media (max-width: $breakpoint-lg) {
    text-align: center;
  }
}

.work-description {
  font-size: 1.125rem;
  line-height: 1.7;
  color: $textPrimaryLight;
  
  .main-bloc-dark & {
    color: $textPrimaryDark;
  }
  
  @media (max-width: $breakpoint-md) {
    font-size: 1rem;
    line-height: 1.6;
  }
}

.work-process {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: $spacing-xl;
  width: 100%;
  
  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: $spacing-lg;
  }
}

.process-step {
  @include flex-center;
  gap: $spacing-lg;
  padding: $spacing-lg;
  background: rgba(255, 255, 255, 0.05);
  border-radius: $border-radius-lg;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all $transition-duration ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(15px);
  
  /* Effet de bordure lumineuse */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: $border-radius-lg;
    padding: 1px;
    background: $gradientLightSecondary;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    opacity: 0.2;
    transition: opacity $transition-duration ease;
    pointer-events: none !important;
    z-index: -1;
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadowHeavy;
    background: rgba(255, 255, 255, 0.08);
    
    &::before {
      opacity: 0.5;
    }
  }
  
  .main-bloc-light & {
    background: rgba(255, 255, 255, 0.1);
    box-shadow: $shadowLight;
    
    &::before {
      background: $gradientLightSecondary;
    }
  }
  
  .main-bloc-dark & {
    background: rgba(51, 65, 85, 0.1);
    box-shadow: $shadowLight;
    
    &::before {
      background: $gradientDarkSecondary;
    }
  }
  
  @media (max-width: $breakpoint-md) {
    @include flex-direction(column);
    text-align: center;
    gap: $spacing-md;
  }
}

.step-number {
  @include flex-center;
  width: 50px;
  height: 50px;
  background: $gradientLightPrimary;
  color: white;
  font-weight: 700;
  font-size: 1.25rem;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: $shadowLight;
  
  .main-bloc-dark & {
    background: $gradientDarkPrimary;
  }
  
  @media (max-width: $breakpoint-md) {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}

.step-content {
  flex: 1;
  @include flex-direction(column);
  gap: $spacing-sm;
}

.step-title {
  @include title-size-h3;
  margin-bottom: $spacing-sm;
  color: $textPrimaryLight;
  
  .main-bloc-dark & {
    color: $textPrimaryDark;
  }
}

.step-description {
  line-height: 1.6;
  color: $textParagraph;
  
  .main-bloc-dark & {
    color: $textParagraphDark;
  }
  
  @media (max-width: $breakpoint-md) {
    font-size: 0.95rem;
  }
}
</style>