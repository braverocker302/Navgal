/**
 * NAVGAL ContactForm Component
 * Semantic form rendering, real-time validation, and honest development submission state.
 */

import { CONTACT_CONFIG } from '../config/contactConfig.js';

export class ContactForm {
  constructor(config = CONTACT_CONFIG) {
    this.config = config;
  }

  render() {
    const categories = this.config.inquiryCategories || [
      { id: 'ENGINEERING', label: 'Engineering' },
      { id: 'RESEARCH', label: 'Research' },
      { id: 'GENERAL', label: 'General' },
      { id: 'MEDIA', label: 'Media' },
      { id: 'OTHER', label: 'Other' }
    ];

    return `
      <div class="contact-form-container reveal-on-scroll delay-200">
        <!-- Telemetry Corner Markers -->
        <div class="visual-corner-tag tag-top-left">FORM // DIRECT-INQUIRY</div>
        <div class="visual-corner-tag tag-top-right">SEC // TLS-READY</div>

        <form id="navgal-contact-form" class="contact-form" novalidate aria-label="Contact NAVGAL form">
          
          <!-- Name Field -->
          <div class="form-group" id="group-name">
            <label for="contact-name" class="form-label">
              <span>Full Name</span>
            </label>
            <input 
              type="text" 
              id="contact-name" 
              name="name" 
              class="form-input" 
              placeholder="e.g. Dr. Eleanor Vance" 
              autocomplete="name"
              required 
              aria-describedby="error-name"
            />
            <span class="field-error-msg" id="error-name" role="alert">FIELD REQUIRED // PLEASE ENTER YOUR NAME</span>
          </div>

          <!-- Email Field -->
          <div class="form-group" id="group-email">
            <label for="contact-email" class="form-label">
              <span>Email Address</span>
            </label>
            <input 
              type="email" 
              id="contact-email" 
              name="email" 
              class="form-input" 
              placeholder="name@organization.com" 
              autocomplete="email"
              required 
              aria-describedby="error-email"
            />
            <span class="field-error-msg" id="error-email" role="alert">INVALID EMAIL // ENTER A VALID ADDRESS</span>
          </div>

          <!-- Organization Field (Optional) -->
          <div class="form-group" id="group-organization">
            <label for="contact-org" class="form-label">
              <span>Organization / Institution</span>
              <span class="optional-indicator">(optional)</span>
            </label>
            <input 
              type="text" 
              id="contact-org" 
              name="organization" 
              class="form-input" 
              placeholder="Aerospace lab, university, or company" 
              autocomplete="organization"
            />
          </div>

          <!-- Inquiry Category Group -->
          <div class="form-group" id="group-category">
            <label class="form-label">
              <span>Inquiry Domain</span>
            </label>
            <div class="inquiry-pills-row" role="radiogroup" aria-label="Inquiry Domain">
              ${categories.map((cat, idx) => `
                <div class="inquiry-pill-option">
                  <input 
                    type="radio" 
                    id="cat-${cat.id.toLowerCase()}" 
                    name="inquiryCategory" 
                    value="${cat.id}" 
                    ${idx === 0 ? 'checked' : ''}
                  />
                  <label for="cat-${cat.id.toLowerCase()}" class="inquiry-pill-label">
                    ${cat.label}
                  </label>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Message Field -->
          <div class="form-group" id="group-message">
            <label for="contact-message" class="form-label">
              <span>Technical Inquiry / Message</span>
            </label>
            <textarea 
              id="contact-message" 
              name="message" 
              class="form-textarea" 
              placeholder="Detail your inquiry, technical interest, or collaboration topic..." 
              required
              aria-describedby="error-message"
            ></textarea>
            <span class="field-error-msg" id="error-message" role="alert">MESSAGE REQUIRED // PLEASE DETAIL YOUR INQUIRY</span>
          </div>

          <!-- Submit Button -->
          <div class="form-submit-row">
            <button type="submit" class="btn-send-inquiry" id="btn-submit-inquiry">
              <span>Transmit Inquiry</span>
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>

          <!-- Development State Notice (Appears upon valid submission) -->
          <div class="form-dev-status-notice" id="form-dev-status-notice" role="status" aria-live="polite">
            <div class="dev-notice-header">
              <span class="brand-dot beacon-pulse"></span>
              <span>TRANSMISSION ENDPOINT NOT YET CONFIGURED</span>
            </div>
            <p class="dev-notice-text">
              Form inputs validated successfully. Secure backend transmission infrastructure will be activated prior to production deployment.
            </p>
          </div>

          <!-- Privacy Microcopy -->
          <p class="privacy-microcopy">
            Information submitted through this form is used solely to evaluate and respond to your direct enquiry.
          </p>

        </form>
      </div>
    `;
  }

  init() {
    const form = document.getElementById('navgal-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    // Real-time input clearing of error states
    [nameInput, emailInput, messageInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          const group = input.closest('.form-group');
          if (group) group.classList.remove('has-error');
        });
      }
    });

    // Form submit listener
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit(form);
    });
  }

  /**
   * Validate fields and trigger isolated submission handler
   */
  handleFormSubmit(form) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const notice = document.getElementById('form-dev-status-notice');

    let isValid = true;

    // Reset error states
    document.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
    if (notice) notice.classList.remove('is-visible');

    // 1. Validate Name
    if (!nameInput.value.trim()) {
      document.getElementById('group-name')?.classList.add('has-error');
      isValid = false;
    }

    // 2. Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
      document.getElementById('group-email')?.classList.add('has-error');
      isValid = false;
    }

    // 3. Validate Message
    if (!messageInput.value.trim()) {
      document.getElementById('group-message')?.classList.add('has-error');
      isValid = false;
    }

    if (!isValid) {
      // Focus first erroneous input for accessibility
      const firstError = form.querySelector('.form-group.has-error input, .form-group.has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    // Prepare form payload
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      organization: formData.get('organization') || null,
      inquiryCategory: formData.get('inquiryCategory'),
      message: formData.get('message'),
      timestamp: new Date().toISOString()
    };

    // Trigger isolated submission logic
    this.submitInquiry(payload);
  }

  /**
   * Isolated submission handler ready for future API attachment
   */
  submitInquiry(payload) {
    // Reveal honest development notice
    const notice = document.getElementById('form-dev-status-notice');
    if (notice) {
      notice.classList.add('is-visible');
    }
  }
}
