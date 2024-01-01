function Modal(element) {
  this.el = element;
  this.el.toggle = this.toggle.bind(this);

  this.content = this.el.querySelector('[data-modal-content]');
  this.backdrop = this.el.querySelector('[data-modal-backdrop]');
  this.button = this.el.querySelector('[data-modal-opener]');
  this.exit = this.el.querySelector('[data-modal-exit]');

  this.button.addEventListener('click', this.toggle.bind(this));
  this.exit.addEventListener('click', this.toggle.bind(this));
}

Modal.prototype.toggle = function toggle() {
  this.content.classList.toggle('hidden');
  this.backdrop.classList.toggle('hidden');
  this.content.classList.toggle('flex');
  this.backdrop.classList.toggle('flex');
};
