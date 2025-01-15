export class Modal {
  constructor(element) {
    this.dialog = element;
    this.findTriggers();
    this.closeBtn = this.dialog.querySelector('[data-modal-close]');
    this.cancelBtn = this.dialog.querySelector('[data-modal-cancel]');
    this.confirmBtn = this.dialog.querySelector('[data-modal-confirm]');
    this.setupEventListeners();
  }

  findTriggers() {
    const modalId = this.dialog.dataset.modal;
    const triggers = document.querySelectorAll(
      `[data-modal-trigger="${modalId}"]`,
    );
    if (triggers && triggers.length > 0) {
      this.triggers = triggers;
    } else {
      this.triggers = document.querySelectorAll('[data-modal-trigger=""]');
    }
  }

  setupEventListeners() {
    this.triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => this.open());
    });
    this.closeBtn?.addEventListener('click', () => this.close());
    this.cancelBtn?.addEventListener('click', () => {
      this.dialog.dispatchEvent(new CustomEvent('modal:cancel'));
      this.close();
    });
    this.confirmBtn?.addEventListener('click', () => {
      this.dialog.dispatchEvent(new CustomEvent('modal:confirm'));
      this.close();
    });
    this.dialog.addEventListener('click', (e) => {
      const dialogDimensions = this.dialog.getBoundingClientRect();
      if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
      ) {
        this.close();
      }
    });
  }

  open() {
    this.dialog.showModal();
    this.dialog.dispatchEvent(new CustomEvent('modal:open'));
  }

  close() {
    this.dialog.close();
    this.dialog.dispatchEvent(new CustomEvent('modal:close'));
  }
}
