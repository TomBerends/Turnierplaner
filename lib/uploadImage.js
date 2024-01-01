const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage });
const sharp = require('sharp');

const resizeImage = async (buffer, maxWidth = 300) =>
  sharp(buffer)
    .metadata()
    .then(({ width }) => {
      if (width > maxWidth) {
        return sharp(buffer).resize(Math.min(width, maxWidth)).toBuffer();
      }
      return buffer;
    });

const processImage = async (buffer, contentType) => {
  const data = await resizeImage(buffer);
  return { data, contentType };
};

const uploadFile = (imageProperty) => upload.single(imageProperty);

const fileToImage = (required) => async (req, res, next) => {
  if (required && !req.file) {
    return res.status(400).send('Keine Datei ausgewählt');
  }
  if (!req.file) {
    return next();
  }
  if (req.file.size >= 1000000) {
    return res.status(400).send('Die maximale Dateigröße beträgt 1MB');
  }
  const image = await processImage(req.file.buffer, req.file.mimetype);
  req.image = image;
  return next();
};

module.exports = (imageProperty, required = false) => [
  uploadFile(imageProperty),
  fileToImage(required),
];
