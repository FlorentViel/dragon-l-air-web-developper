<template>
  <section>
    <header class="page-intro">
      <h1 :class="theme.isDarkMode ? 'h1-dark' : 'h1-light'">Contact</h1>
      <p :class="theme.isDarkMode ? 'text-color-dark' : 'text-color-light'">
        Décrivez votre projet. Je vous réponds par e-mail. Un nom et une adresse e-mail suffisent.
      </p>
    </header>

    <div class="layout">
      <aside class="panel" :class="theme.isDarkMode ? 'panel-dark text-color-dark' : 'panel-light text-color-light'">
        <h2 :class="theme.isDarkMode ? 'h2-dark' : 'h2-light'">Coordonnées</h2>
        <p><a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a></p>
        <p><a :href="contactInfo.phoneHref">{{ contactInfo.phoneDisplay }}</a></p>
        <p><a :href="contactInfo.github" target="_blank" rel="noopener noreferrer">GitHub · {{ contactInfo.githubLabel }}</a></p>
        <p><a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn · {{ contactInfo.linkedinLabel }}</a></p>
      </aside>

      <form
        class="panel form"
        :class="theme.isDarkMode ? 'panel-dark text-color-dark' : 'panel-light text-color-light'"
        @submit="validateAndSubmit"
      >
        <div class="row">
          <label>
            Nom*
            <input name="lastName" type="text" autocomplete="family-name" placeholder="Nom" required>
            <span v-if="errors.lastName" class="error">{{ errors.lastName }}</span>
          </label>
          <label>
            Prénom
            <input name="firstName" type="text" autocomplete="given-name" placeholder="Prénom">
          </label>
        </div>
        <div class="row">
          <label>
            Adresse e-mail*
            <input name="email" type="email" autocomplete="email" placeholder="vous@exemple.fr" required>
            <span v-if="errors.email" class="error">{{ errors.email }}</span>
          </label>
          <label>
            Téléphone
            <input name="phone" type="tel" autocomplete="tel" placeholder="Téléphone">
          </label>
        </div>
        <label>
          Objet
          <input name="object" type="text" placeholder="Site vitrine, boutique, maintenance…">
        </label>
        <label>
          Message
          <textarea name="message" rows="5" maxlength="4000" required placeholder="Parlez-moi de votre activité et de ce que vous attendez du site."></textarea>
        </label>
        <div class="hp" aria-hidden="true">
          <label>
            Société
            <input name="company" type="text" tabindex="-1" autocomplete="off">
          </label>
        </div>
        <label class="check">
          <input v-model="acceptPolicy" type="checkbox" required>
          <span>
            J'accepte la <router-link :to="{ name: 'privacy-policy' }">politique de confidentialité</router-link>
          </span>
        </label>
        <button
          type="submit"
          class="submit"
          :class="theme.isDarkMode ? 'btn-dark-mode' : 'btn-light-mode'"
          :disabled="!acceptPolicy || sending"
        >
          {{ sending ? 'Envoi…' : 'Envoyer' }}
        </button>
        <p v-if="status" class="status" :class="statusOk ? 'status-ok' : 'error'">{{ status }}</p>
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
      formData: {
        lastName: '',
        firstName: '',
        email: '',
        phone: '',
        object: '',
        message: ''
      }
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
      this.formData = {
        lastName: form.lastName.value.trim(),
        firstName: form.firstName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        object: form.object.value.trim(),
        message: form.message.value.trim(),
        company: form.company.value,
        acceptPolicy: true
      };

      if (!this.formData.lastName) {
        this.errors.lastName = 'Le nom est requis';
        return;
      }
      if (!this.formData.email) {
        this.errors.email = "L'email est requis";
        return;
      }

      this.sending = true;
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.formData)
        });
        const data = await response.json().catch(() => ({}));

        if (response.ok) {
          this.statusOk = true;
          this.status = 'Message envoyé. Je vous réponds par e-mail.';
          form.reset();
          this.acceptPolicy = false;
          this.errors = {};
        } else {
          this.status = data.error || 'Le message n’a pas pu être envoyé.';
        }
      } catch {
        this.status = 'Le message n’a pas pu être envoyé.';
      } finally {
        this.sending = false;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 0.75rem;
  align-items: start;
}

h2 {
  text-align: left;
  margin-bottom: 0.45rem;
}

aside p {
  margin: 0.45rem 0;
  line-height: 1.5;
}

aside a,
.check a {
  color: inherit;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  position: relative;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.85rem;
}

input,
textarea {
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid rgba(116, 108, 247, 0.35);
  padding: 0.7rem 0.85rem;
  font: inherit;
  font-size: 0.95rem;
  background: #fff;
  color: #111;
}

textarea {
  resize: vertical;
}

.check {
  flex-direction: row;
  align-items: center;
}

.check input {
  width: auto;
}

.error {
  color: #c0392b;
  font-size: 0.8rem;
}

.status {
  margin: 0;
}

.status-ok {
  color: #0b7a3b;
}

.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.submit {
  align-self: flex-start;
  cursor: pointer;
  border: 0;
}

.submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 800px) {
  .layout,
  .row {
    grid-template-columns: 1fr;
  }
}
</style>
