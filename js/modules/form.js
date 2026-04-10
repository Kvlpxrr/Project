export class FormManager {
  constructor() {
    this.bookingForm = document.getElementById('bookingForm');
    this.subscribeForm = document.getElementById('subscribeForm');
    this.modal = document.getElementById('modalOverlay');
    this.init();
  }

  init() {
    // Booking form
    this.bookingForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.showThankYouModal();
      this.bookingForm.reset();
    });

    // Subscribe form
    this.subscribeForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.showSubscribeModal();
      this.subscribeForm.reset();
    });

    // Close modal
    document.getElementById('modalClose')?.addEventListener('click', () => this.closeModal());
    document.getElementById('modalOkBtn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  showThankYouModal() {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = modal?.querySelector('.modal-title');
    const modalText = modal?.querySelector('.modal-text');
    
    if (modalTitle) modalTitle.textContent = 'Thank You!';
    if (modalText) modalText.textContent = 'Thank you for sending your request. We will contact you shortly to confirm the details.';
    
    modal?.classList.add('active');
    document.body.classList.add('modal-open');
  }

  showSubscribeModal() {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = modal?.querySelector('.modal-title');
    const modalText = modal?.querySelector('.modal-text');
    
    if (modalTitle) modalTitle.textContent = 'Subscribed!';
    if (modalText) modalText.textContent = 'Thank you for subscribing! You will receive our updates soon.';
    
    modal?.classList.add('active');
    document.body.classList.add('modal-open');
  }

  closeModal() {
    const modal = document.getElementById('modalOverlay');
    modal?.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}