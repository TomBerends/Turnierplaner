import User from '../../models/User.js';

const imageView = async (req, res, _next) => {
  const { userName } = req.params;
  const user = await User.findOneByUserName(userName);
  const { image } = user;
  if (!image || !image.data) {
    return res.sendStatus(404);
  }
  return res
    .status(200)
    .contentType(image.contentType)
    .send(Buffer.from(image.data, 'base64'));
};

export default imageView;
