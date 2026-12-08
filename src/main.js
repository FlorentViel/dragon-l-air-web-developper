import '@/assets/styles/main.scss'
import '@fortawesome/fontawesome-free/css/all.min.css';

import { createApp } from 'vue';
import { createStore } from 'vuex';
import { createHead } from '@unhead/vue/client';
import App from './App.vue';
import router from './router';
import siteMetrics from './plugins/site-metrics';

// Configuration Font Awesome
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faArrowDown,
  faGlobe,
  faCartShopping,
  faMagnifyingGlass,
  faWrench,
  faPhone,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';

library.add(
  faArrowLeft,
  faArrowRight,
  faArrowDown,
  faGlobe,
  faCartShopping,
  faMagnifyingGlass,
  faWrench,
  faPhone,
  faEnvelope,
);

const app = createApp(App);
const head = createHead();

// Enregistrement global du composant Font Awesome
app.component('font-awesome-icon', FontAwesomeIcon);

// Créez votre store
const store = createStore({
    state: {
      isNext: false
    },
    mutations: {
      setIsNext(state, value) {
        state.isNext = value;
      }
    }
})

app.use(router);
app.use(store);
app.use(siteMetrics, router);
app.use(head);

app.mount('#app');