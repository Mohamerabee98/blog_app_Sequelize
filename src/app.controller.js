import * as connect from "./db/connect.js";
import authRouter from "./modules/auth/auth.controller.js"
import blogRouter from "./modules/blog/blog.controller.js"
const bootstrap = async (app, express) => {
  // pares req  ==> buffer to json
  app.use(express.json());

  await connect.connectionDB();
  await connect.syncModels();

  app.use("/auth" , authRouter)
  app.use("/blog" , blogRouter)
  


};
export default bootstrap;
