import { Router } from 'express';

import { withValidated } from '../../core/middleware/validate.js';

import { exampleRequestSchema } from './example.schema.js';
import { buildGreeting } from './example.service.js';

const exampleRouter = Router();

exampleRouter.get(
  '/greet',
  ...withValidated(exampleRequestSchema, (req, res) => {
    const { name } = req.validated.query;
    res.status(200).json(buildGreeting(name));
  })
);

export { exampleRouter };
