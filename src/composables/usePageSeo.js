import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';
import { SITE_NAME, SITE_URL, defaultDescription, contactInfo } from '@/data/site';

export function usePageSeo() {
  const route = useRoute();

  useHead(computed(() => {
    const title = route.meta.title || SITE_NAME;
    const description = route.meta.description || defaultDescription;
    const path = route.meta.canonical || route.path;
    const url = `${SITE_URL}${path === '/' ? '' : path}`;
    const isHome = route.name === 'home';

    const meta = [
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: 'fr_FR' },
      { property: 'og:site_name', content: SITE_NAME },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ];

    const head = {
      title,
      meta,
      link: [{ rel: 'canonical', href: url }],
    };

    if (isHome) {
      head.script = [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: SITE_NAME,
            url: SITE_URL,
            description: defaultDescription,
            email: contactInfo.email,
            telephone: '+33648744230',
            areaServed: 'FR',
            founder: {
              '@type': 'Person',
              name: contactInfo.name,
              jobTitle: 'Développeur web freelance',
              sameAs: [contactInfo.github, contactInfo.linkedin],
            },
          }),
        },
      ];
    }

    return head;
  }));
}
