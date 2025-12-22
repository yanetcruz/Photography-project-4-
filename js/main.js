//Navigation Menu Toggle Script
// Get references to the menu button and menu elements
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');

// Add click event listener to toggle the menu
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('is-open');
});