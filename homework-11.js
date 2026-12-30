import "./cards.js";
import "./modal.js";
import "./form.js";
import "./homework-6.js";
import "./homework-7.js";
import "./homework-8.js";
import "./homework-9.js";
import "./homework-10.js";
import "./homework-11.js";
import { Form } from "./form.js";
import { Modal } from "./modal.js";

// Уровень 1, добавления футера

const emailForm = document.querySelector('.email_subscription');

emailForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const formObject = Object.fromEntries(formData.entries());
  console.log(formObject);
});

// Уровень 2, добавления модального окна регистрации

const regModal = new Modal ('reg_modal');
const regButton = document.querySelector('.button_panel__registration_buttton');

regButton.addEventListener('click', () => {
  regModal.openModal();
  regModal.checkModalState();
});

// Валидация паролей

const passwordInput = document.querySelector('input[name=password]');
const confirmInput = document.querySelector('input[name=password_confirmation]');

const regForm = new Form ('reg_form');

passwordInput.addEventListener("change", (event) => {
  regForm.checkIsValid();
});

confirmInput.addEventListener("change", (event) => {
  regForm.checkIsValid();
});

// Сброс значений формы

const resetButton = document.querySelector('.reset_button');

console.log(resetButton);

resetButton.addEventListener("click", (event) => {
  regForm.resetForm();
});

// Вывод данных в консоль через метод Класса

const registrationForm = document.getElementById('reg_form')

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(regForm.getFormParameters())
  regModal.closeModal();
});
