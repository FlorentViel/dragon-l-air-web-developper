<template>
  <section class="contact-page" :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
    <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Contact</h1>

    <div id="formbg" :class="theme.isDarkMode ? 'main-bloc-dark' : 'main-bloc-light'">
      <div id="social">
        <a class="social-item" :href="`mailto:${contactInfo.email}`">
          <span class="icon-badge" aria-hidden="true"><i class="fa-solid fa-envelope"></i></span>
          <span>{{ contactInfo.email }}</span>
        </a>
        <a class="social-item" :href="contactInfo.phoneHref">
          <span class="icon-badge" aria-hidden="true"><i class="fa-solid fa-phone"></i></span>
          <span>{{ contactInfo.phoneDisplay }}</span>
        </a>
        <a class="social-item" :href="contactInfo.github" target="_blank" rel="noopener noreferrer">
          <span class="icon-badge" aria-hidden="true"><i class="fa-brands fa-github"></i></span>
          <span>{{ contactInfo.githubLabel }}</span>
        </a>
        <a class="social-item" :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer">
          <span class="icon-badge" aria-hidden="true"><i class="fa-brands fa-linkedin"></i></span>
          <span>{{ contactInfo.linkedinLabel }}</span>
        </a>
      </div>

      <form
        id="contact"
        :class="theme.isDarkMode ? 'dark' : 'light'"
        @submit="validateAndSubmit"
      >
        <div class="form-row">
          <div class="form-group">
            <label for="lastName">Nom*</label>
            <input id="lastName" name="lastName" type="text" autocomplete="family-name" placeholder="Nom" required>
            <p v-if="errors.lastName" class="error-message">{{ errors.lastName }}</p>
          </div>
          <div class="form-group">
            <label for="firstName">Prénom</label>
            <input id="firstName" name="firstName" type="text" autocomplete="given-name" placeholder="Prénom">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="email">Adresse e-mail*</label>
            <div class="input-group">
              <span class="input-group-text" aria-hidden="true">@</span>
              <input id="email" name="email" type="email" autocomplete="email" placeholder="vous@exemple.fr" required>
            </div>
            <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
          </div>
          <div class="form-group">
            <label for="phone">Téléphone</label>
            <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="Téléphone">
          </div>
        </div>
        <div class="form-group">
          <label for="object">Objet</label>
          <input id="object" name="object" type="text" placeholder="Site vitrine, boutique, maintenance…">
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" maxlength="4000" required placeholder="Parlez-moi de votre activité et de ce que vous attendez du site."></textarea>
          <p v-if="errors.message" class="error-message">{{ errors.message }}</p>
        </div>
        <div class="hp" aria-hidden="true">
          <label for="company">Société</label>
          <input id="company" name="company" type="text" tabindex="-1" autocomplete="off">
        </div>
        <label class="checkbox-label">
          <input v-model="acceptPolicy" type="checkbox" required>
          <span>
            J'accepte la <router-link :to="{ name: 'privacy-policy' }">politique de confidentialité</router-link>
          </span>
        </label>
        <button
          type="submit"
          class="submit-button"
          :class="theme.isDarkMode ? 'backgroundDark' : 'backgroundLight'"
          :disabled="!acceptPolicy || sending"
        >
          <span v-if="sending"><i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...</span>
          <span v-else>Envoyer</span>
        </button>
        <p v-if="status" class="status" :class="statusOk ? 'status-ok' : 'error-message'">{{ status }}</p>
      </form>
    </div>
  </section>
</template>

<script>
import { contactInfo } from '@/data/site';

export default {
  props: ['theme'],
  data() {
    return {
      contactInfo,
      errors: {},
      acceptPolicy: false,
      sending: false,
      status: '',
      statusOk: false,
    };
  },
  methods: {
    async validateAndSubmit(event) {
      event.preventDefault();

      this.status = '';
      this.statusOk = false;
      this.errors = {};

      if (!this.acceptPolicy) {
        this.status = 'Veuillez accepter la politique de confidentialité.';
        return;
      }

      const form = event.target;
      const formData = {
        lastName: form.lastName.value.trim(),
        firstName: form.firstName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        object: form.object.value.trim(),
        message: form.message.value.trim(),
        company: form.company.value,
        acceptPolicy: true,
      };

      if (!formData.lastName) {
        this.errors.lastName = 'Le nom est requis';
        return;
      }
      if (!formData.email) {
        this.errors.email = "L'email est requis";
        return;
      }
      if (formData.message.length < 10) {
        this.errors.message = 'Le message doit contenir au moins 10 caractères.';
        return;
      }

      this.sending = true;
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await response.json().catch(() => ({}));

        if (response.ok) {
          this.statusOk = true;
          this.status = 'Message envoyé. Je vous réponds par e-mail.';
          form.reset();
          this.acceptPolicy = false;
        } else {
          this.status = data.error || 'Le message n’a pas pu être envoyé.';
        }
      } catch {
        this.status = 'Le message n’a pas pu être envoyé.';
      } finally {
        this.sending = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.contact-page {
  width: 100%;
}

h1 {
  text-align: center;
  margin-bottom: $spacing-xl;
}

#formbg {
  display: flex;
  gap: $spacing-2xl;
  width: 100%;
  padding: $spacing-2xl;
  border-radius: $border-radius-xl;
  border: 1px solid rgba(116, 108, 247, 0.25);
  backdrop-filter: blur(16px);
  position: relative;

  &.main-bloc-light {
    background: rgba(255, 255, 255, 0.92);
    box-shadow: $shadowMedium;
  }

  &.main-bloc-dark {
    background: rgba(0, 28, 32, 0.88);
    box-shadow: $shadowMedium;
  }
}

#social {
  width: 38%;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.social-item {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md;
  border-radius: $border-radius;
  text-decoration: none;
  color: inherit;
  background: rgba(116, 108, 247, 0.06);
  border: 1px solid rgba(116, 108, 247, 0.18);
  transition: transform $transition-duration ease, border-color $transition-duration ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(116, 108, 247, 0.45);
  }
}

.icon-badge {
  width: 46px;
  height: 46px;
  flex: 0 0 46px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: $StartLightGradient;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(116, 108, 247, 0.25);

  .main-bloc-dark & {
    color: #dbe4ff;
    background: rgba(53, 64, 253, 0.25);
  }
}

#contact {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  min-width: 0;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-md;
}

.form-group label,
.checkbox-label {
  display: block;
  margin-bottom: $spacing-sm;
  font-weight: 600;
}

input:not([type='checkbox']),
textarea,
.input-group-text {
  width: 100%;
  padding: $spacing-md;
  border-radius: $border-radius;
  font: inherit;
  font-size: 1rem;
}

#contact.light input:not([type='checkbox']),
#contact.light textarea,
#contact.light .input-group-text {
  border: 1px solid rgba(116, 108, 247, 0.3);
  color: $textPrimaryLight;
  background: rgba(255, 255, 255, 0.9);
}

#contact.dark input:not([type='checkbox']),
#contact.dark textarea,
#contact.dark .input-group-text {
  border: 1px solid rgba(116, 108, 247, 0.35);
  color: $textPrimaryDark;
  background: rgba(15, 23, 42, 0.55);
}

.input-group {
  display: flex;
  align-items: stretch;
}

.input-group-text {
  width: auto;
  border-right: 0;
  border-radius: $border-radius 0 0 $border-radius;
  display: flex;
  align-items: center;
}

.input-group input {
  border-radius: 0 $border-radius $border-radius 0;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-weight: 400;
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    accent-color: $StartLightGradient;
  }

  a {
    color: $StartLightGradient;
  }
}

.submit-button {
  align-self: flex-start;
  min-width: 160px;
  padding: $spacing-md $spacing-xl;
  border: 0;
  border-radius: $border-radius;
  font: inherit;
  font-weight: 600;
  color: $white;
  cursor: pointer;

  &.backgroundLight { background: $gradientLightPrimary; }
  &.backgroundDark { background: $gradientDarkPrimary; }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.error-message {
  color: $error;
  font-size: 0.85rem;
  margin: $spacing-xs 0 0;
}

.status {
  margin: 0;
}

.status-ok {
  color: $success;
}

.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

@media (max-width: $breakpoint-md) {
  #formbg {
    flex-direction: column;
    padding: $spacing-lg;
  }

  #social,
  .form-row {
    width: 100%;
    grid-template-columns: 1fr;
  }
}
</style>
