import { initChakras } from './modules/chakras.js';
import { initContactForm } from './modules/contact-form.js';
import { initHeader } from './modules/header.js';
import { initReveal } from './modules/reveal.js';
import { initYear } from './modules/year.js';

document.documentElement.classList.add('has-js');

initHeader();
initReveal();
initChakras();
initContactForm();
initYear();
