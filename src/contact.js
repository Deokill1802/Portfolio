/* Section Contact : enveloppe animée, formulaire, validation et envoi réel. */

import { siteConfig } from './site.config.js';
import { asset, loadSequence, playFrames } from './lib/frame-player.js';
import { reduceMotion } from './lib/settings.js';
import { tx } from './i18n.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const letter = document.getElementById('lettre');
const image = document.getElementById('lettre-image');
const openButton = document.getElementById('lettre-ouvrir');
const closeButton = document.getElementById('lettre-fermer');
const form = document.getElementById('lettre-formulaire');
const emailField = document.getElementById('champ-email');
const messageField = document.getElementById('champ-message');
const sendButton = document.getElementById('lettre-envoyer');
const status = document.getElementById('lettre-statut');

let isOpen = true; // l'enveloppe est ouverte à l'arrivée
let isBusy = false;

/** Joue une séquence de l'enveloppe ; l'image fixe reste en place si elle est indisponible. */
async function playLetter(id) {
  if (reduceMotion()) return;
  try {
    await playFrames(image, await loadSequence(id));
  } catch {
    /* séquence indisponible : on passe directement à l'état final */
  }
}

function setStatus(text, state = '') {
  status.textContent = text;
  status.dataset.state = state;
}

/** Joue l'ouverture puis affiche le formulaire (sans gérer le verrou ni le focus). */
async function unfoldLetter() {
  await playLetter('lettre-ouverture');
  image.src = asset('05-contact/lettre-ouverte.png');
  openButton.hidden = true;
  form.hidden = false;
  letter.classList.add('is-open');
  openButton.setAttribute('aria-expanded', 'true');
  isOpen = true;
}

/** Cache le formulaire puis joue la fermeture ; `showToggle` laisse « Écris-moi » visible pendant l'animation. */
async function foldLetter(showToggle = true) {
  form.hidden = true;
  openButton.hidden = !showToggle;
  letter.classList.remove('is-open');
  await playLetter('lettre-fermeture');
  image.src = asset('05-contact/lettre-fermee.png');
  openButton.setAttribute('aria-expanded', 'false');
  isOpen = false;
}

/** Ouvre l'enveloppe puis affiche le formulaire. */
async function openLetter() {
  if (isOpen || isBusy) return;
  isBusy = true;
  // Le bouton reste posé sur l'enveloppe pendant l'animation, puis cède la place à « Envoyer ».
  await unfoldLetter();
  isBusy = false;
  emailField.focus({ preventScroll: true });
}

/** Cache le formulaire puis referme l'enveloppe. */
async function closeLetter() {
  if (!isOpen || isBusy) return;
  isBusy = true;
  await foldLetter();
  isBusy = false;
  openButton.focus({ preventScroll: true });
}

/** Trajectoire de l'enveloppe : petit élan, envol hors de l'écran, puis retour par la gauche. */
const FLIGHT_OUT = [
  { transform: 'translate(0, 0) rotate(0deg)' },
  { transform: 'translate(-3%, 4%) rotate(3deg)', offset: 0.25 },
  { transform: 'translate(130vw, -80vh) rotate(-28deg)' },
];
const FLIGHT_IN = [
  { transform: 'translate(-130vw, 25vh) rotate(18deg)' },
  { transform: 'translate(2%, -2%) rotate(-2deg)', offset: 0.85 },
  { transform: 'translate(0, 0) rotate(0deg)' },
];

/** Fait sortir l'enveloppe de l'écran puis la ramène à sa place. */
async function flyLetter() {
  const stage = image.parentElement;
  const out = stage.animate(FLIGHT_OUT, { duration: 900, easing: 'cubic-bezier(0.55, 0, 0.75, 0.2)', fill: 'forwards' });
  await out.finished;
  const back = stage.animate(FLIGHT_IN, { duration: 1000, delay: 350, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)', fill: 'both' });
  await back.finished;
  out.cancel();
  back.cancel();
}

/** Après un envoi réussi : l'enveloppe se ferme, part, revient et se rouvre (sauf mouvement réduit). */
async function sendLetterAway() {
  if (reduceMotion()) return;
  isBusy = true;
  try {
    await foldLetter(false);
    await flyLetter();
    await unfoldLetter();
    emailField.focus({ preventScroll: true });
  } catch {
    /* animation interrompue : le message est déjà parti, on n'affiche pas d'erreur */
  } finally {
    isBusy = false;
  }
}

/** Affiche ou efface l'erreur d'un champ. */
function setFieldError(field, message) {
  const error = document.getElementById(field.getAttribute('aria-describedby'));
  error.textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

/** Valide les deux champs et place le focus sur le premier en erreur. */
function validate() {
  const emailOk = setFieldError(
    emailField,
    EMAIL_PATTERN.test(emailField.value.trim()) ? '' : tx('Indique une adresse email valide.', 'Please enter a valid email address.'),
  );
  const messageOk = setFieldError(
    messageField,
    messageField.value.trim() ? '' : tx('Écris ton message.', 'Please write your message.'),
  );
  if (!emailOk) emailField.focus();
  else if (!messageOk) messageField.focus();
  return emailOk && messageOk;
}

/** Message affiché tant qu'aucun service d'envoi n'est raccordé. */
function missingServiceMessage() {
  const email = siteConfig.email;
  const fallback = email ? tx(` Écris-moi directement à ${email}.`, ` Email me directly at ${email}.`) : '';
  return tx(
    `Le service d’envoi n’est pas encore raccordé : ton message n’a pas été envoyé.${fallback}`,
    `The sending service isn’t connected yet: your message was not sent.${fallback}`,
  );
}

/** Envoie le message au service configuré ; lève une erreur si la réponse n'est pas un succès. */
async function sendMessage() {
  const response = await fetch(siteConfig.contactFormEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: siteConfig.contactFormKey,
      subject: 'Nouveau message depuis le portfolio',
      email: emailField.value.trim(),
      message: messageField.value.trim(),
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) throw new Error(`Réponse ${response.status}`);
}

async function submit(event) {
  event.preventDefault();
  if (sendButton.disabled || !validate()) return;
  if (!siteConfig.contactFormEndpoint) {
    setStatus(missingServiceMessage(), 'error');
    return;
  }
  const label = [...sendButton.childNodes];
  sendButton.disabled = true;
  sendButton.textContent = tx('Envoi…', 'Sending…');
  setStatus(tx('Envoi en cours…', 'Sending your message…'));
  try {
    await sendMessage();
    form.reset();
    setStatus('');
    await sendLetterAway();
    setStatus(tx('Message envoyé. Merci, je te réponds vite !', 'Message sent. Thanks, I’ll get back to you soon!'), 'success');
  } catch {
    setStatus(tx('L’envoi a échoué. Réessaie dans un instant.', 'Sending failed. Please try again in a moment.'), 'error');
  } finally {
    sendButton.disabled = false;
    sendButton.replaceChildren(...label);
  }
}

/** Branche l'enveloppe et son formulaire. */
export function initContact() {
  openButton.addEventListener('click', openLetter);
  closeButton.addEventListener('click', closeLetter);
  form.addEventListener('submit', submit);
  letter.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen) closeLetter();
  });
  for (const field of [emailField, messageField]) {
    field.addEventListener('input', () => setFieldError(field, ''));
  }
}
