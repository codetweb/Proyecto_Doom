const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const response = document.getElementById('response');

const noMessages = [
  '¿Segura? 🥺 Anda, di que sí… ¿sí?',
  'Doom ya vio venir esa respuesta… ¡pero yo todavía tengo esperanza! 😅',
  'Una noche de cine, palomitas y buena compañía… piénsalo otra vez. 🍿',
  'No quiero alterar el multiverso, pero un SÍ tuyo lo cambiaría todo. 😉',
  'Última transmisión: esta invitación incluye sonrisas gratis. ¿Aceptas? ♥'
];

let noClicks = 0;
let missionAccepted = false;

function launchGreenConfetti() {
  const colors = ['#C8F08D', '#A5C77A', '#75A957', '#D9F4B0', '#E7F5D5'];
  const pieces = 100;

  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.setProperty('--x', `${Math.random() * 100}vw`);
    piece.style.setProperty('--size', `${6 + Math.random() * 7}px`);
    piece.style.setProperty('--confetti-color', colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty('--duration', `${2.4 + Math.random() * 2.2}s`);
    piece.style.setProperty('--delay', `${Math.random() * 0.45}s`);
    piece.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
    piece.style.setProperty('--spin', `${360 + Math.random() * 900}deg`);
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
}

yesBtn.addEventListener('click', () => {
  if (missionAccepted) return;
  missionAccepted = true;
  response.innerHTML = '¡MISIÓN ACEPTADA! ♥<br>¡Entonces nos vemos el 23 de diciembre! ✨';
  yesBtn.textContent = '¡SÍ, VAMOS! ♥';
  yesBtn.disabled = true;
  noBtn.disabled = true;
  noBtn.textContent = 'Misión cumplida';
  launchGreenConfetti();

  // CAMBIA este número por tu WhatsApp: código de país + número,
  // sin el signo +, espacios ni guiones. Ejemplo de Bolivia: 591XXXXXXXX.
  const miWhatsApp = '59173794112';
  const mensaje = '¡Hola! Acepto la misión. ¡Nos vemos el 23 de diciembre para Avengers: Doomsday!';
  const enlaceWhatsApp = `https://wa.me/${miWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  // Abre WhatsApp en otra pestaña para que la invitación siga mostrando la aceptación.
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
});

noBtn.addEventListener('click', () => {
  if (missionAccepted) return;
  const message = noMessages[Math.min(noClicks, noMessages.length - 1)];
  response.textContent = message;
  noClicks++;
});
