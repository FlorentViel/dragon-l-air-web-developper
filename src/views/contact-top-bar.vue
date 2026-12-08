<template>
  <div class="topbar" :class="theme.isDarkMode ? 'topbar-dark' : 'topbar-light'">
    <div class="topbar-inner">
      <ul class="socials">
        <li>
          <a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i class="fa-brands fa-linkedin"></i>
          </a>
        </li>
        <li>
          <a :href="contactInfo.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i class="fa-brands fa-github"></i>
          </a>
        </li>
      </ul>
      <div class="contacts">
        <a :href="contactInfo.phoneHref">
          <font-awesome-icon :icon="['fas', 'phone']" />
          {{ contactInfo.phoneDisplay }}
        </a>
        <a :href="`mailto:${contactInfo.email}`">
          <font-awesome-icon :icon="['fas', 'envelope']" />
          {{ contactInfo.email }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { contactInfo } from '@/data/site';

defineProps(['theme']);
</script>

<style lang="scss" scoped>
.topbar {
  font-size: 0.78rem;
}

.topbar-light {
  background: rgba(116, 108, 247, 0.12);
  color: #1a1a1a;
}

.topbar-dark {
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
}

.topbar-inner {
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.55rem 0;
}

.socials,
.contacts {
  display: flex;
  align-items: center;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

a:hover {
  text-decoration: underline;
}

@media (max-width: 700px) {
  .topbar-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .contacts {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>
