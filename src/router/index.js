import { createRouter, createWebHistory } from 'vue-router'
import '@fortawesome/fontawesome-free/css/all.css';
import welcome from '../views/welcome.vue'
import aboutMe from '../views/aboutMe.vue'
import service from '../views/service.vue'
import projet from '../views/projet.vue'
import contact from '../views/contact.vue'
import privacyPolicy from '../views/privacyPolicy.vue'
import ServiceDetail from '@/views/service_detail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 };
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: welcome,
      meta: {
        title: "Dragon's Lair Web Developer | Florent Vieville, développeur web freelance",
        description: "Florent Vieville, développeur web freelance. Sites vitrines, e-commerce, référencement naturel et maintenance pour entreprises et indépendants.",
        nav: 'home',
      },
    },
    {
      path: '/aboutMe',
      name: 'aboutMe',
      component: aboutMe,
      meta: {
        title: "À propos | Dragon's Lair Web Developer",
        description: "Florent Vieville, développeur web freelance. Parcours, façon de travailler et compétences : Vue.js, JavaScript, PHP, Symfony.",
        nav: 'aboutMe',
      },
    },
    {
      path: '/service',
      name: 'service',
      component: service,
      meta: {
        title: "Services web | Dragon's Lair Web Developer",
        description: "Création de site internet, boutique en ligne, référencement naturel et maintenance. Prestations de Florent Vieville, développeur web freelance.",
        nav: 'service',
      },
    },
    {
      path: '/projet',
      name: 'projet',
      component: projet,
      meta: {
        title: "Projets | Dragon's Lair Web Developer",
        description: "Réalisations de Florent Vieville, développeur web freelance : sites personnels et portfolio Dragon's Lair.",
        nav: 'projet',
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: contact,
      meta: {
        title: "Contact | Dragon's Lair Web Developer",
        description: "Contactez Florent Vieville pour un site vitrine, une boutique en ligne ou un accompagnement web. Réponse par e-mail ou téléphone.",
        nav: 'contact',
      },
    },
    {
      path: '/privacyPolicy',
      name: 'privacyPolicy',
      component: privacyPolicy,
      meta: {
        title: "Politique de confidentialité | Dragon's Lair Web Developer",
        description: "Politique de confidentialité du formulaire de contact de Dragon's Lair Web Developer. Données collectées, finalité et droit à l'effacement.",
        canonical: '/privacy-policy',
      },
    },
    {
      path: '/privacy-policy',
      name: 'privacy-policy',
      component: privacyPolicy,
      meta: {
        title: "Politique de confidentialité | Dragon's Lair Web Developer",
        description: "Politique de confidentialité du formulaire de contact de Dragon's Lair Web Developer. Données collectées, finalité et droit à l'effacement.",
        canonical: '/privacy-policy',
      },
    },
    {
      path: '/service/:id',
      name: 'ServiceDetail',
      component: ServiceDetail,
      props: true,
      meta: {
        title: "Service | Dragon's Lair Web Developer",
        description: "Détail d'une prestation web proposée par Florent Vieville, développeur web freelance.",
        nav: 'service',
      },
    },
  ],
});

export default router
