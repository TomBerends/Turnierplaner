const dropzone = document.querySelector('#dropzone');
const dropzoneFile = document.querySelector('#dropzone-file');
dropzoneFile.addEventListener('change', (event) => {
  event.preventDefault();
  const files = event.target.files;
  if (files.length > 0) {
    const file = event.target.files[0];
    processCsvFile(file);
  }
});
dropzone.addEventListener('dragover', (event) => {
  // Prevent browser's file download
  event.preventDefault();
});
dropzone.addEventListener('drop', (event) => {
  event.preventDefault();
  if (event.dataTransfer.items) {
    [...event.dataTransfer.items].forEach((item) => {
      if (item.kind === 'file') {
        const file = item.getAsFile();
        processCsvFile(file);
      }
    });
  }
});
