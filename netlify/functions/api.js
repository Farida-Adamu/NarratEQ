const express = require('express');
const cors = require('cors');
const serverless = require('serverless-http');
const router = require('../../server/router');

const app = express();
app.use(cors());
app.use(express.json());
// Netlify forwards the original function path, including this prefix.
app.use('/.netlify/functions/api', router);

module.exports.handler = serverless(app);
