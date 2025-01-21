
import tenantRoutes from "./globalConfigRoutes";

import { FastifyInstance } from "fastify";

const basePrefix = "/config/v1/api";

export default async function (app: FastifyInstance) {
 
  app.register(tenantRoutes, { prefix: `${basePrefix}` });
  
}