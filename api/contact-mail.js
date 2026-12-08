import nodemailer from 'nodemailer';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map();

const ALLOWED_ORIGINS = new Set([
  'https://www.thedragonslairwebdeveloper.com',
  'https://thedragonslairwebdeveloper.com',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
]);

function stripHeader(value) {
  return String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

function escapeHtml(value) {
  return stripHeader(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function allow(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export async function handleContact(body, { ip, origin }) {
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return { status: 403, body: { error: 'Origine refusée.' } };
  }

  if (!allow(ip || 'unknown')) {
    return { status: 429, body: { error: 'Trop de messages. Réessayez dans quelques minutes.' } };
  }

  if (String(body?.company ?? '').trim()) {
    return { status: 200, body: { ok: true } };
  }

  const lastName = stripHeader(body?.lastName);
  const firstName = stripHeader(body?.firstName);
  const email = stripHeader(body?.email).toLowerCase();
  const phone = stripHeader(body?.phone);
  const object = stripHeader(body?.object);
  const message = String(body?.message ?? '').replace(/\u0000/g, '').trim();

  if (!body?.acceptPolicy) {
    return { status: 400, body: { error: 'Vous devez accepter la politique de confidentialité.' } };
  }
  if (!lastName || lastName.length > 80 || firstName.length > 80) {
    return { status: 400, body: { error: 'Indiquez un nom valide.' } };
  }
  if (phone.length > 30 || object.length > 120) {
    return { status: 400, body: { error: 'Un champ est trop long.' } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { status: 400, body: { error: 'Indiquez une adresse e-mail valide.' } };
  }
  if (message.length < 10 || message.length > 4000) {
    return { status: 400, body: { error: 'Le message doit contenir entre 10 et 4000 caractères.' } };
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || 'florent.vieville03@gmail.com';
  if (!user || !pass) {
    console.error('SMTP non configuré');
    return { status: 503, body: { error: 'L’envoi est momentanément indisponible.' } };
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Dragon's Lair" <${user}>`,
    to,
    replyTo: email,
    subject: `Contact : ${object || 'Sans objet'} — ${lastName}`.slice(0, 180),
    text: [
      `Nom: ${lastName}`,
      `Prénom: ${firstName || 'Non renseigné'}`,
      `Email: ${email}`,
      `Téléphone: ${phone || 'Non renseigné'}`,
      '',
      message,
    ].join('\n'),
    html: `
      <h2>Nouveau message de contact</h2>
      <p><strong>Nom :</strong> ${escapeHtml(lastName)}</p>
      <p><strong>Prénom :</strong> ${escapeHtml(firstName || 'Non renseigné')}</p>
      <p><strong>Email :</strong> ${escapeHtml(email)}</p>
      <p><strong>Téléphone :</strong> ${escapeHtml(phone || 'Non renseigné')}</p>
      <h3>Message</h3>
      <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    `,
  });

  return { status: 200, body: { ok: true } };
}
