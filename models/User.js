const mongoose = require('mongoose');
const crypto = require('crypto');
const validator = require('validator');

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      validate: [validator.isEmail, 'Ungültige E-Mail Adresse'],
      required: true,
      lowercase: true,
      trim: true,
    },
    userName: {
      type: String,
      validate: {
        validator: (value) =>
          value && !['admin', 'root', 'new'].includes(value.toLowerCase()),
        message: (props) => `"${props.value}" ist kein erlaubter Benutzername.`,
      },
      index: true,
      unique: true,
      required: true,
    },
    firstName: {
      type: String,
      trim: true,
      default: '',
    },
    lastName: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      data: Buffer,
      contentType: String,
    },
    roles: {
      type: [String],
      enum: ['USER', 'ADMIN'],
      default: 'USER',
    },
    hash: String,
    salt: String,
  },
  {
    timestamps: true,
  },
);

const createSalt = () => crypto.randomBytes(16).toString('hex');

const createSaltedHash = (password, salt) =>
  crypto.pbkdf2Sync(password, salt, 100000, 256, 'sha256').toString('hex');

userSchema.methods.setPassword = function setPassword(password) {
  this.salt = createSalt();
  this.hash = createSaltedHash(password, this.salt);
};

userSchema.methods.isPasswordValid = function isPasswordValid(password) {
  return this.hash === createSaltedHash(password, this.salt);
};

userSchema.methods.isSameAs = function isSameAs(user) {
  return user && user.userName === this.userName;
};

userSchema.methods.gravatar = function generateGravatar() {
  const hash = crypto
    .createHash('md5')
    .update(this.email.trim().toLowerCase())
    .digest('hex');
  return `https://www.gravatar.com/avatar/${hash}?d=robohash&s=290`;
};

userSchema.methods.isAdmin = function isAdmin() {
  return this.roles.includes('ADMIN');
};

userSchema.methods.hasImage = function hasImage() {
  return this.image && this.image.data;
};

userSchema.virtual('fullName').get(function fullName() {
  if (this.firstName && this.lastName) {
    return `${this.firstName} ${this.lastName}`;
  }
  if (this.firstName) {
    return this.firstName;
  }
  return this.userName;
});

userSchema.virtual('avatar').get(function avatar() {
  if (this.image && this.image.data) {
    return `data:${this.image.contentType};base64,${this.image.data.toString(
      'base64',
    )}`;
  }
  return this.gravatar();
});

userSchema.post('save', (err, doc, next) => {
  if (err.name === 'MongoServerError' && err.code === 11000) {
    next(
      new Error(
        'Ein Benutzer mit dem Benutzernamen oder der E-Mail Adresse existiert bereits.',
      ),
    );
  } else if (err.name === 'ValidationError' && err.errors) {
    next(new Error(Object.values(err.errors).join('\n')));
  } else {
    next();
  }
});

userSchema.statics.count = function count() {
  return this.countDocuments();
};

userSchema.statics.findOneByUserName = function findByUserName(userName) {
  return this.findOne({ userName });
};

userSchema.statics.newSince = async function newSince(date) {
  const resultArray = await this.aggregate([
    { $match: { createdAt: { $gt: date } } },
    {
      $group: {
        _id: null,
        userNames: { $push: '$userName' },
        count: { $sum: 1 },
      },
    },
  ]);
  return resultArray.length ? resultArray[0].count : 0;
};

module.exports = mongoose.model('User', userSchema);
