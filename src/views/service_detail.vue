<template>
  <section v-if="service">
    <router-link class="back" :to="{ name: 'service' }" :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'">
      <font-awesome-icon icon="arrow-left" /> Retour aux services
    </router-link>

    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">{{ service.title }}</h1>
      <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ service.shortDescription }}</p>
    </header>

    <div class="detail panel" :class="theme.isDarkMode ? 'panel-dark' : 'panel-light'">
      <img v-if="service.image" :src="service.image" :alt="service.title">
      <div class="layout">
        <div class="copy">
          <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">{{ service.description }}</p>
          <Button :to="{ name: 'contact' }" :theme="theme">Demander ce service</Button>
        </div>
        <ul v-if="service.features" :class="theme.isDarkMode ? 'features-dark' : 'features-light'">
          <li v-for="feature in service.features" :key="feature">{{ feature }}</li>
        </ul>
      </div>
    </div>
  </section>
  <section v-else class="page-intro">
    <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Service introuvable</h1>
    <router-link :to="{ name: 'service' }">Retour aux services</router-link>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';
import { serviceData } from '@/data/services';
import { SITE_NAME, SITE_URL } from '@/data/site';
import Button from '@/components/Button.vue';

defineProps(['theme']);

const route = useRoute();
const service = computed(() => serviceData.find((item) => item.id === route.params.id));

useHead(computed(() => {
  if (!service.value) {
    return { title: `Service introuvable | ${SITE_NAME}` };
  }
  const title = `${service.value.title} | ${SITE_NAME}`;
  const description = service.value.shortDescription;
  const url = `${SITE_URL}/service/${service.value.id}`;
  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
    ],
    link: [{ rel: 'canonical', href: url }],
  };
}));
</script>

<style lang="scss" scoped>
.back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  margin-bottom: 1rem;
}

.detail {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(220px, 0.8fr);
  gap: 1.75rem;
  align-items: start;
}

img {
  width: 100%;
  max-height: 280px;
  border-radius: 0.8rem;
  object-fit: cover;
}

p {
  margin: 0 0 1.1rem;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

li {
  padding: 0.65rem 0.85rem;
  border-radius: 0.55rem;
}

.features-light li {
  background: rgba(116, 108, 247, 0.1);
  color: #1a1a1a;
}

.features-dark li {
  background: rgba(115, 0, 255, 0.22);
  color: #fff;
}

@media (max-width: 720px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

</style>
