const User = require('../../models/User');

const imageView = async (req, res, _next) => {
  const { userName } = req.params;
  const user = await User.findOne({ userName });
  const { image } = user;
  if (!image || !image.data) {
    return res.sendStatus(404);
  }
  return res
    .status(200)
    .contentType(image.contentType)
    .send(Buffer.from(image.data, 'base64'));
};

module.exports = imageView;
