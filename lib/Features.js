const createFeature = (title = '', active = false) => {
  let enabled = active;
  return {
    get title() {
      return title;
    },
    get isEnabled() {
      return enabled;
    },
    get isDisabled() {
      return !enabled;
    },
    enable() {
      enabled = true;
    },
    disable() {
      enabled = false;
    },
    toggle() {
      enabled = !enabled;
    },
  };
};

const features = { registration: createFeature('Registrierung', true) };

module.exports = features;
