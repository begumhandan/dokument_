import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";

import usersRouter from "./routes/users.router";
import documentsRouter from "./routes/documents.router";
import documentRevisionsRouter from "./routes/document-revisions.router";

const app = new Hono();

app.use(logger());
app.use("/*", cors());
app.use(
  "/*",
  cors({
    origin: "localhost:3000",
    allowHeaders: ["X-Custom-Header", "Upgrade-Insecure-Requests", "Content-Type"],
    allowMethods: ["POST", "GET", "OPTIONS", "DELETE", "PATCH"],
    exposeHeaders: ["Content-Length", "X-Kuma-Revision"],
    maxAge: 600,
    credentials: true,
  })
);
app.get("/", (c) => c.text("Hello from Hono!"));

app.route("/users", usersRouter);
app.route("/documents", documentsRouter);

app.route("/document-revisions", documentRevisionsRouter);

export default {
  port: 5000,
  fetch: app.fetch,
};

// const app = new Hono()

// const API_KEY="your-api-key"

// const apiKeyAuth =async (c: { req: { header: (arg0: string) => any } } , next: () => any) =>{
//   const apiKeyHeader =c.req.header('X-API-KEY')
//   if(apiKeyHeader && apiKeyHeader ===API_KEY)
//   {
//     await next()
//   }else
//   {
//     throw new HTTPException(401,{message :'Unauthorized:Invalid API Key'})
//   }
// }

// app.use('/app/*', apiKeyAuth)

// app.get('/app/me',(c)=> {
//   return c.json({name:"admin",password:"1234"})
// })

// app.get('/public/info', (c) => {
//   return c.text('This is public information, no API key needed.')
// })

// export default app
