(function () {
  // Simple client-side moderation list for immediate user feedback.
  const blockedWords = ['fuck', 'shit', 'bitch', 'asshole', 'bastard', 'damn'];
  const blockedViolencePhrases = ['kill', 'murder', 'stab', 'shoot', 'beat up', 'hurt people', 'attack'];

  // Returns true if text contains profanity or violent phrases.
  function hasBlockedLanguage(text) {
    const normalized = (text || '').toLowerCase();

    const hasWord = blockedWords.some(function (word) {
      const pattern = new RegExp('\\b' + word + '\\b', 'i');
      return pattern.test(normalized);
    });

    if (hasWord) {
      return true;
    }

    return blockedViolencePhrases.some(function (phrase) {
      return normalized.includes(phrase);
    });
  }

  // Adds live validation behavior to the March activity form.
  function initMarchFormValidation() {
    const form = document.querySelector('.march-form');
    const input = document.getElementById('favoriteMarchThing');

    if (!form || !input) {
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    if (!submitButton) {
      return;
    }

    // Create a live status line if template doesn't already have one.
    let status = form.querySelector('.form-live-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-live-status';
      status.setAttribute('aria-live', 'polite');
      form.appendChild(status);
    }

    function updateState() {
      const value = input.value.trim();
      const hasBlocked = hasBlockedLanguage(value);
      const isValid = value.length > 0 && !hasBlocked;

      submitButton.disabled = !isValid;
      submitButton.setAttribute('aria-disabled', String(!isValid));

      status.classList.remove('is-error');
      if (value.length === 0) {
        status.textContent = 'Enter a favorite March activity to enable submit.';
        return;
      }

      if (hasBlocked) {
        status.textContent = 'Please remove profanity or violent language before submitting.';
        status.classList.add('is-error');
        return;
      }

      status.textContent = 'Looks good. You can submit now.';
    }

    input.addEventListener('input', updateState);
    updateState();
  }

  window.addEventListener('DOMContentLoaded', initMarchFormValidation);
})();
