<template>
  <footer id="footerBar" :class="theme.isDarkMode ? 'nav-dark' : 'nav-light'">
    <div class="footer-content">
      <div class="footer-left">
        <span class="style-text">
          <router-link :class="theme.isDarkMode ? 'footerTextDark' : 'footerTextLight'" to="/privacyPolicy">Politique de confidentialité</router-link>
        </span>
        <div class="footer-social">
          <a :href="socialLinks.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="footer-social-link">
            <i class="fab fa-github"></i>
          </a>
          <a :href="socialLinks.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="footer-social-link">
            <i class="fab fa-linkedin"></i>
          </a>
          <a :href="`mailto:${socialLinks.email}`" aria-label="Email" class="footer-social-link">
            <i class="fas fa-envelope"></i>
          </a>
        </div>
      </div>
      <div class="footer-right">
        <span class="style-text" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
          &copy; Florent Vieville {{ currentYear }}
        </span>
        <span class="style-text" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">Tous droits réservés</span>
      </div>
    </div>
  </footer>
</template>

<script>
import { socialLinks } from '@/config/social';

export default {
  props: ['theme'],
  data() {
    return { socialLinks };
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
  },
};
</script>

<style lang="scss" scoped>

#footerBar {
  width: 100vw;
  height: auto;
  filter: drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25));
  bottom: 0;
  background-size: 100vw;
  position: relative;
  padding: $spacing-lg $spacing-xl;
  transition: background-color 0.3s ease;
  margin: 0 auto;

  &.nav-dark {
    background-color: $bgDark1;
  }

  &.nav-light {
    background-color: $bgLight1;
  }
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: $spacing-lg;

  @media (max-width: $breakpoint-md) {
    flex-direction: column;
    text-align: center;
  }
}

.footer-left {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  align-items: flex-start;

  @media (max-width: $breakpoint-md) {
    align-items: center;
  }
}

.footer-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: $spacing-xs;

  @media (max-width: $breakpoint-md) {
    align-items: center;
  }
}

.footer-social {
  display: flex;
  gap: $spacing-md;

  .footer-social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(116, 108, 247, 0.15);
    color: $textSecondaryLight;
    transition: all $transition-duration ease;

    &:hover {
      background: rgba(116, 108, 247, 0.3);
      color: $StartLightGradient;
      transform: translateY(-2px);
    }

    .nav-dark & {
      background: rgba(53, 64, 253, 0.15);
      color: $textSecondaryDark;

      &:hover {
        background: rgba(53, 64, 253, 0.3);
        color: $StartDarkGradient;
      }
    }
  }
}

.footerTextLight {
  color: $textSecondaryLight;
  text-decoration: none;
  transition: color $transition-duration ease;
  
  &:hover {
    color: $textLinkHover;
  }
}

.footerTextDark {
  color: $textSecondaryDark;
  text-decoration: none;
  transition: color $transition-duration ease;
  
  &:hover {
    color: $textLinkHoverDark;
  }
}

.text-color-light {
  color: $textPrimaryLight;
}

.text-color-dark {
  color: $textPrimaryDark;
}

.centered {
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-end {
  text-align: right;
}

.style-text {
  font-size: 0.875rem;
  font-weight: 500;
}

</style>