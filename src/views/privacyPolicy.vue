<template>
  <section>
    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Politique de confidentialité</h1>
    </header>
    <article class="panel" :class="theme.isDarkMode ? 'panel-dark text-color-dark' : 'panel-light text-color-light'">
      <p>Aucune donnée n'est recueillie à des fins commerciales, ni destinée à la revente.</p>
      <p>Les données stockées sont uniquement celles envoyées par le formulaire de contact. En validant le formulaire, vous consentez à ce que ces données soient collectées et traitées.</p>
      <p>Vous avez le droit à l'effacement. Sur demande, je peux supprimer l'ensemble de vos données. Écrivez-moi par e-mail pour faire cette demande.</p>
      <p>Ces données servent uniquement à répondre à votre message et à vous recontacter si besoin. Un nom et une adresse e-mail sont nécessaires pour recevoir une réponse. Le droit à l'effacement s'applique aussi à ces informations.</p>
    </article>
  </section>
</template>

<script setup>
defineProps(['theme']);
</script>

<style lang="scss" scoped>
article {
  max-width: 46rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
