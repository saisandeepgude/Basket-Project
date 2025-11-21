import express, { Request, Response } from 'express';
import cors from 'cors';
import * as fs from 'fs';
import * as path from 'path';

const app = express();
const PORT = 3000;

// Enable CORS so the web app can call this API
app.use(cors());

// Endpoint to get basket data
app.get('/api/basket', (req: Request, res: Response) => {
  try {
    // Check if running from dist folder (compiled) or root (ts-node)
    const basketPath = __dirname.endsWith('dist')
      ? path.join(__dirname, '..', 'basket.json')
      : path.join(__dirname, 'basket.json');
    const basketData = fs.readFileSync(basketPath, 'utf8');
    const basket = JSON.parse(basketData);

    res.json(basket);
  } catch (error) {
    console.error('Error reading basket.json:', error);
    res.status(500).json({ error: 'Failed to read basket data' });
  }
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Basket API available at http://localhost:${PORT}/api/basket`);
});

