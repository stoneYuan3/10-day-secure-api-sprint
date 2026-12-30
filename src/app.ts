import express, { type Express, type Request, type Response } from 'express';
import 'dotenv/config'
import { config } from './config';
import bookmarksRouter from './routes/bookmarks'

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use(express.json())
app.use('/bookmarks', bookmarksRouter)

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`);
});