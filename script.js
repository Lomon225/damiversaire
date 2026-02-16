// Lancer le compte à rebours sur index.html
function startCountdown() {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return; // ne s'exécute que sur index.html

  // Date cible : demain à 00:00:00
  const now = new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0, 0, 0
  );

  const timer = setInterval(() => {
    const current = new Date().getTime();
    const distance = target.getTime() - current;

    if (distance <= 0) {
      clearInterval(timer);
      countdownEl.textContent = "C'est le moment ! 💖";
      // Petite pause avant redirection
      setTimeout(() => {
        window.location.href = "valentin.html";
      }, 2000);
      return;
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.textContent = `${hours}h ${minutes}min ${seconds}s`;
  }, 1000);
}

// Montrer / cacher un message de capsule
function toggleMessage(num) {
  const p = document.getElementById('capsule-msg-' + num);
  if (!p) return;

  if (p.classList.contains('hidden')) {
    p.classList.remove('hidden');   // montre le texte
  } else {
    p.classList.add('hidden');      // recache si on reclique
  }
}

document.addEventListener('DOMContentLoaded', startCountdown);
