import { FastifyInstance } from 'fastify';
import {
    createBulk,
    getByBulkUploadId,
    searchBulkUploadsWithProgramCount,
    updateBulkUpload,
    deleteBulkUpload,
} from '../controllers/bulk_upload_controller';
const bulkUploadRoutes = async (fastify: FastifyInstance) => {
    fastify.post('/bulkupload', createBulk);
    fastify.get('/bulkupload/:id', getByBulkUploadId);
    fastify.get('/bulkuploads', searchBulkUploadsWithProgramCount);
    fastify.put('/bulkupload/:id', updateBulkUpload);
    fastify.delete('/bulkupload/:id', deleteBulkUpload);
}

export default bulkUploadRoutes;
