class HttpError extends Error {
  constructor({ status, title, message, backUrl }) {
    super(message);
    this.status = status;
    this.title = title;
    this.backUrl = backUrl;
    Error.captureStackTrace(this, HttpError);
  }
}

module.exports = HttpError;
