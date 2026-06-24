const express = require('express');
const cors = require('cors');
const router = require('./router');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', router);

const PORT = process.env.PORT || 5174;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`NarratEQ API listening on http://localhost:${PORT}`);
});
