import { handleContact } from './contact-mail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = String(forwarded || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const result = await handleContact(req.body || {}, {
      ip,
      origin: req.headers.origin,
    });
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error('Envoi du formulaire impossible', error?.code || error?.name);
    return res.status(500).json({ error: 'Le message n’a pas pu être envoyé.' });
  }
}
