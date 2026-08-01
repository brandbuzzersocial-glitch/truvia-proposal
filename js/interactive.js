/* ==========================================================================
   INTERACTIVE LOGIC - FAQ ACCORDION, MODALS & FORM HANDLERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FAQ Accordion Logic
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 2. Download Proposal PDF Trigger
  const downloadBtns = document.querySelectorAll('.trigger-download-pdf');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Trigger native print / PDF save
      window.print();
    });
  });

  // 3. Contact Modal Logic
  const contactModal = document.getElementById('contactModal');
  const openContactBtns = document.querySelectorAll('.trigger-contact-modal');
  const closeBtns = document.querySelectorAll('.modal-close');

  openContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (contactModal) contactModal.classList.add('active');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (contactModal) contactModal.classList.remove('active');
    });
  });

  // Close modal on background overlay click
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        contactModal.classList.remove('active');
      }
    });
  }

  // 4. Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.innerHTML = `
        <div style="text-align: center; padding: 24px 0;">
          <div style="width: 64px; height: 64px; background-color: rgba(255, 107, 0, 0.1); color: #FF6B00; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <h3 style="margin-bottom: 12px;">Message Received</h3>
          <p style="color: #555560; font-size: 0.95rem; margin-bottom: 24px;">
            Thank you for reaching out. We will get back to you immediately to assist Truvia.
          </p>
          <button class="btn btn-secondary contact-close-btn" style="width: 100%;">Close</button>
        </div>
      `;

      document.querySelector('.contact-close-btn').addEventListener('click', () => {
        contactModal.classList.remove('active');
      });
    });
  }
});
