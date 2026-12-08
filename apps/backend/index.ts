
import express from 'express';

const app = express();
const PORT = 3000;

app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend listening on port ${PORT}`);
});
