import { FastifyRequest, FastifyReply } from 'fastify';
import bulkConfigModel from '../models/bulk_upload_models'; // Adjust path to BulkUpload model

export const createBulk = async (
  request: FastifyRequest<{
    Body: {
      srNo: number;
      groupId: number;
      studentName: string;
      dob: string;
      class: string;
      parentsContactNumber: string;
      HtmlMarks: number;
      NodejsMarks: number;
      javascriptMarks: number;
      englishMarks: number;
      hardwareNetworking: number;
      Marketing: number;
      averageCreditScore: number;
      created_by?: string;
      modified_by?: string;
    };
  }>,
  reply: FastifyReply
) => {
  const {
    srNo,
    groupId,
    studentName,
    dob,
    class: studentClass,
    parentsContactNumber,
    HtmlMarks,
    NodejsMarks,
    javascriptMarks,
    englishMarks,
    hardwareNetworking,
    Marketing,
    averageCreditScore,
    created_by,
    modified_by,
  } = request.body;

  try {
    // Create a new bulkupload record with all required fields
    const bulkupload = await bulkConfigModel.create({
      srNo,
      groupId,
      studentName,
      dob,
      class: studentClass,
      parentsContactNumber,
      HtmlMarks,
      NodejsMarks,
      javascriptMarks,
      englishMarks,
      hardwareNetworking,
      Marketing,
      averageCreditScore,
      created_by,
      modified_by,
    });

    // Return success response with the created bulkupload
    reply.status(201).send({
      status_code: 201,
      message: 'BulkUpload created successfully',
      bulkupload,
    });
  } catch (error) {
    // Handle errors (e.g., database issues)
    reply.status(500).send({
      status_code: 500,
      message: 'Failed to create BulkUpload',
      error: (error as Error).message,
    });
  }
};

export const getByBulkUploadId = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) => {
  const { id } = request.params;

  try {
    // Fetch bulkupload by primary key (id)
    const bulkupload = await bulkConfigModel.findByPk(id);

    // If bulkupload is not found, return 404 response
    if (!bulkupload) {
      return reply.status(404).send({
        status_code: 404,
        message: 'BulkUpload not found',
      });
    }

    // Return bulkupload data in the response
    reply.status(200).send({
      status_code: 200,
      message: 'BulkUpload retrieved successfully',
      bulkupload, // You can customize the response format as needed
    });
  } catch (error) {
    // Handle errors (database connection issues, etc.)
    reply.status(500).send({
      status_code: 500,
      message: 'Failed to fetch BulkUpload',
      error: (error as Error).message,
    });
  }
};

export const searchBulkUploadsWithProgramCount = async (
  request: FastifyRequest<{
    Querystring: {
      name?: string;
      type?: string;
      id?: string;
      page?: string;
      limit?: string;
    };
  }>,
  reply: FastifyReply
) => {
  const { name, type, id, page = '1', limit = '10' } = request.query;

  try {
    const whereConditions: { [key: string]: any } = {};

    // Build where conditions based on query parameters
    if (name) {
      whereConditions.name = name;
    }
    if (type) {
      whereConditions.type = type;
    }
    if (id) {
      whereConditions.id = id;
    }

    // Convert page and limit to integers with default values
    const pageNumber = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;

    // Calculate offset for pagination
    const offset = (pageNumber - 1) * pageSize;

    // Query the database with filtering and pagination
    const { count, rows: bulkuploads } = await bulkConfigModel.findAndCountAll({
      where: whereConditions,
      limit: pageSize,
      offset: offset,
    });

    // If no bulkuploads found, return a 404 response
    if (bulkuploads.length === 0) {
      return reply.status(404).send({
        status_code: 404,
        message: 'No BulkUploads found matching the criteria',
        state: [],
      });
    }

    // Send response with pagination details
    reply.status(200).send({
      status_code: 200,
      message: 'BulkUploads retrieved successfully',
      total_bulkuploads: count,
      total_pages: Math.ceil(count / pageSize),
      current_page: pageNumber,
      bulkuploads,
    });
  } catch (error) {
    console.error('Error fetching BulkUploads:', error);

    // Handle server errors
    reply.status(500).send({
      status_code: 500,
      message: 'Failed to fetch BulkUploads',
    });
  }
};

export const updateBulkUpload = async (
  request: FastifyRequest<{ Params: { id: string }; Body: { name?: string; type?: string } }>,
  reply: FastifyReply
) => {
  const { id } = request.params;
  const { name, type } = request.body;

  try {
    // Find the bulkupload by primary key (id)
    const bulkupload = await bulkConfigModel.findByPk(id);

    // If bulkupload is not found, return 404 response
    if (!bulkupload) {
      return reply.status(404).send({
        status_code: 404,
        message: 'BulkUpload not found',
      });
    }

    // Update bulkupload details
    bulkupload.studentName = name ?? bulkupload.studentName;
    bulkupload.type = type ?? bulkupload.type;
    await bulkupload.save();

    // Return success response with the updated bulkupload
    reply.status(200).send({
      status_code: 200,
      message: 'BulkUpload updated successfully',
      bulkupload,
    });
  } catch (error) {
    // Handle any errors (e.g., database issues)
    reply.status(500).send({
      status_code: 500,
      message: 'Failed to update BulkUpload',
      error: (error as Error).message,
    });
  }
};

export const deleteBulkUpload = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) => {
  const { id } = request.params;
  try {
    const bulkupload = await bulkConfigModel.findByPk(id);
    if (!bulkupload) {
      return reply.status(404).send({ status_code: 404, message: 'BulkUpload not found' });
    }
    bulkupload.is_deleted = true;
    await bulkupload.save();
    reply.status(200).send({ status_code: 200, message: 'BulkUpload deleted successfully' });
  } catch (error) {
    reply.status(500).send({
      status_code: 500,
      message: 'Failed to delete BulkUpload',
      error: (error as Error).message,
    });
  }
};
