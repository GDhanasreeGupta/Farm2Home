/**
 * FarmToHome - Client-Side Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Role Selector in Registration Page
  const roleInputs = document.querySelectorAll('input[name="role"]');
  const roleCards = document.querySelectorAll('.role-card');

  if (roleCards.length && roleInputs.length) {
    roleCards.forEach(card => {
      card.addEventListener('click', () => {
        const targetRole = card.getAttribute('data-role');
        roleCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        roleInputs.forEach(input => {
          if (input.value === targetRole) {
            input.checked = true;
          }
        });
      });
    });
  }

  // 2. Auto-close Alert Messages
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(alert => {
    const closeBtn = alert.querySelector('.alert-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 250);
      });
    }
  });

  // 3. Fallback for Broken Images
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
      this.onerror = null;
      this.src = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80';
    });
  });

  // 4. Demo Login Credentials Filler
  window.fillDemoCredentials = function(email, password) {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');
    if (emailField && passwordField) {
      emailField.value = email;
      passwordField.value = password;
      const submitBtn = document.getElementById('login-submit-btn');
      if (submitBtn) {
        submitBtn.classList.add('ring-4', 'ring-green-300');
        setTimeout(() => submitBtn.classList.remove('ring-4', 'ring-green-300'), 500);
      }
    }
  };
});
