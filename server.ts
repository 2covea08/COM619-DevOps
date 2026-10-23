import express from 'express';
import ViteExpress from 'vite-express';

const app = express();
const PORT = 3000;
app.use(express.json());



ViteExpress.listen(app, PORT, () => console.log(`ViteExpress listening on port ${PORT}.`));