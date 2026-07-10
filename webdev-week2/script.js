// ---------- Dark / Light "Session" Toggle ----------
const themeToggle = document.getElementById('theme-toggle');
const toggleLabel = document.getElementById('toggle-label');

themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');

  themeToggle.setAttribute('aria-pressed', String(isDark));
  toggleLabel.textContent = isDark ? 'Night Session' : 'Day Session';
});


// ---------- Contact Form Validation ----------
const form = document.getElementById('contact-form');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

const successMessage = document.getElementById('success-message');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  if (message) {
    input.classList.add('invalid');
  } else {
    input.classList.remove('invalid');
  }
}

function validateName() {
  const value = nameInput.value.trim();
  if (value === '') {
    setFieldError(nameInput, nameError, 'Please enter your name.');
    return false;
  }
  setFieldError(nameInput, nameError, '');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === '') {
    setFieldError(emailInput, emailError, 'Please enter your email.');
    return false;
  }
  if (!emailPattern.test(value)) {
    setFieldError(emailInput, emailError, 'Please enter a valid email address.');
    return false;
  }
  setFieldError(emailInput, emailError, '');
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value === '') {
    setFieldError(messageInput, messageError, 'Please enter a message.');
    return false;
  }
  setFieldError(messageInput, messageError, '');
  return true;
}

// Validate a field the moment the user leaves it...
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

// ...and clear the error live as they type a fix, without waiting for blur again
nameInput.addEventListener('input', function () {
  if (nameInput.classList.contains('invalid') && nameInput.value.trim() !== '') {
    setFieldError(nameInput, nameError, '');
  }
});
emailInput.addEventListener('input', function () {
  if (emailInput.classList.contains('invalid') && emailPattern.test(emailInput.value.trim())) {
    setFieldError(emailInput, emailError, '');
  }
});
messageInput.addEventListener('input', function () {
  if (messageInput.classList.contains('invalid') && messageInput.value.trim() !== '') {
    setFieldError(messageInput, messageError, '');
  }
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  successMessage.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMessage.textContent = 'Your message has been filed successfully. I\'ll respond soon!';
    form.reset();

    // Clear any leftover "invalid" styling from earlier attempts
    [nameInput, emailInput, messageInput].forEach((input) => input.classList.remove('invalid'));
  } else {
    successMessage.textContent = '';
  }
});
