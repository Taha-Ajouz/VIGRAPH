const form = document.getElementById('form');
const overlay = document.getElementById('overlay');
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

function showMessage(text) {
  document.getElementById('welc').textContent = text;
  overlay.hidden = false;
}

document.getElementById('ok').addEventListener('click', () => {
  overlay.hidden = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, textarea')];
  if (fields.some(field => field.value.trim() === '')) {
    showMessage('Please fill in all the fields.');
  } else if (!form.email.checkValidity()) {
    showMessage('Please enter a valid email.');
  } else {
    fields.forEach(field => localStorage.setItem(field.name, field.value));
    showMessage("You're welcome!");
    form.reset();
  }
});

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
