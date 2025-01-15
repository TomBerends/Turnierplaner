import express from 'express';
import methodOverride from 'method-override';

export default async (app) => {
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(methodOverride('_method'));
};
