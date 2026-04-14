import { Hono } from "hono";
import { emailController } from "./controllers/email.controller";
import { apiMiddleware } from "./middlewares/api";

const app = new Hono();

app.use("*", apiMiddleware);


app.post("/email", emailController);


export default {
  port: 3001,
  fetch: app.fetch
};
