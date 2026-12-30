import 'dotenv/config'
import { config } from './config';
import bookmarksRouter from './routes/bookmarks'
import express, {
  type Express,
  type Request,
  type Response,
  type NextFunction,
} from 'express';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use(express.json())
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  next(err);
});

app.use('/bookmarks', bookmarksRouter)

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`);
});