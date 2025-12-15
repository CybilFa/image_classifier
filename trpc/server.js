import express from 'express';
import { initTRPC } from '@trpc/server';
import * as trpcExpress from '@trpc/server/adapters/express';

const t = initTRPC.create();

const appRouter = t.router({
  uploadImage: t.procedure.mutation(() => {
    // Fake AI model
    return {
      label: 'cat',
      confidence: 0.92
    };
  }),
});

const app = express();
app.use(express.json());

app.use(
  '/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
  })
);

app.listen(4000, () => {
  console.log('tRPC server running at http://localhost:4000/trpc');
});
