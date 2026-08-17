/**
 * AquaFlow Login — main.js
 * Handles form validation and password toggle.
 */

(function () {
  'use strict';

  const form         = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('error-username');
  const passwordError = document.getElementById('error-password');
  const toggleBtn    = document.getElementById('togglePassword');
  const submitBtn    = document.getElementById('submitBtn');

  // ── Password toggle ──────────────────────────────────────────
  toggleBtn.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    toggleBtn.setAttribute('aria-label',
      isHidden ? 'Hide password' : 'Show password');

    // Swap eye / eye-off icon
    const svg = toggleBtn.querySelector('svg');
    if (isHidden) {
      // eye-off
      svg.innerHTML = `
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8
                 a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8
                 a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      `;
    } else {
      // eye
      svg.innerHTML = `
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      `;
    }
  });

  // ── Live validation helpers ──────────────────────────────────
  function setError(input, errorEl, message) {
    const group = input.closest('.form__group');
    group.classList.add('has-error');
    errorEl.textContent = message;
  }

  function clearError(input) {
    input.closest('.form__group').classList.remove('has-error');
  }

  function validateUsername() {
    const val = usernameInput.value.trim();
    if (!val) {
      setError(usernameInput, usernameError, 'Username is required');
      return false;
    }
    if (val.length < 3) {
      setError(usernameInput, usernameError, 'Username must be at least 3 characters');
      return false;
    }
    clearError(usernameInput);
    return true;
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) {
      setError(passwordInput, passwordError, 'Password is required');
      return false;
    }
    if (val.length < 6) {
      setError(passwordInput, passwordError, 'Password must be at least 6 characters');
      return false;
    }
    clearError(passwordInput);
    return true;
  }

  // Validate on blur (when user leaves the field)
  usernameInput.addEventListener('blur', validateUsername);
  passwordInput.addEventListener('blur', validatePassword);

  // Clear error as user types
  usernameInput.addEventListener('input', function () {
    if (this.closest('.form__group').classList.contains('has-error')) {
      validateUsername();
    }
  });
  passwordInput.addEventListener('input', function () {
    if (this.closest('.form__group').classList.contains('has-error')) {
      validatePassword();
    }
  });

  // ── Form submit ───────────────────────────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const usernameOk = validateUsername();
    const passwordOk = validatePassword();

    if (!usernameOk || !passwordOk) return;

    // Simulate loading state
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    // Simulate async login (replace with real fetch/XHR in production)
    setTimeout(function () {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      alert('Sign In successful! (demo only)');
    }, 1500);
  });
})();
