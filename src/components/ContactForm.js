import { STUDIO_CONFIG } from '../config.js';

export class ContactForm {
  constructor(formElement) {
    this.form = formElement;
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  handleSubmit() {
    const coupleNames = this.form.querySelector('#coupleNames').value.trim();
    const eventDate = this.form.querySelector('#eventDate').value;
    const eventType = this.form.querySelector('#eventType').value;
    const location = this.form.querySelector('#eventLocation').value.trim();
    const notes = this.form.querySelector('#eventNotes').value.trim();

    if (!coupleNames || !eventDate) {
      alert('Please fill in your names and wedding date so we can check availability.');
      return;
    }

    const messageLines = [
      STUDIO_CONFIG.whatsappTemplates.enquiryPrefix,
      ``,
      `• Couple: ${coupleNames}`,
      `• Event Date: ${eventDate}`,
      `• Celebration: ${eventType}`,
      `• Location / Venue: ${location || 'Nagpur / Destination'}`,
      notes ? `• Vision & Notes: ${notes}` : null,
      ``,
      `Sent via GDPF.IN portfolio enquiry.`
    ].filter(Boolean);

    const fullMessage = messageLines.join('\n');
    const encoded = encodeURIComponent(fullMessage);
    const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encoded}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }
}
