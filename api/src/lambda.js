// AWS Lambda entry — wraps the same Express app used by `npm run dev`.
// Deployed via Serverless Framework (serverless.yml at repo root).
import serverless from 'serverless-http';
import app from './index.js';

export const handler = serverless(app);
