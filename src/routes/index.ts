
import tenantRoutes from "./globalConfigRoutes";
import bulkUploadRoutes from "./bulk_upload_route";

import { FastifyInstance } from "fastify";

const basePrefix = "/config/v1/api";

export default async function (app: FastifyInstance) {
 
  app.register(tenantRoutes, { prefix: `${basePrefix}` });
  app.register(bulkUploadRoutes, { prefix: `${basePrefix}` });
  
}