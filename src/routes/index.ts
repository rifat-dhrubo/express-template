import { Router } from 'express';

import { exampleRouter } from '../modules/example/example.route.js';

const apiRouter = Router();

apiRouter.use('/example', exampleRouter);

export { apiRouter };
