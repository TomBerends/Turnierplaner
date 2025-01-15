import express from 'express';
import config from './config/index.js';

const app = express();

await config(app);

export default app;
