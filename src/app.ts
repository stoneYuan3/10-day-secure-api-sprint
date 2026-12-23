import express, { type Express, type Request, type Response } from 'express';
import 'dotenv/config'

const app: Express = express();
const port = Number(process.env.PORT) || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});