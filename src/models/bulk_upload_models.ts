import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/instance';
import { beforeSave } from '../hooks/timeFormatHook';
import { convertEmptyStringsToNull } from '../hooks/convertEmptyStringsToNull';

class BulkUploadModel extends Model {
 is_deleted: boolean | undefined;
  studentName: any;
  type: any;
}

BulkUploadModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    srNo: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    studentName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dob: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    class: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    parentsContactNumber: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    HtmlMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    NodejsMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    javascriptMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    englishMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    hardwareNetworking: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Marketing: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    averageCreditScore: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    created_on: {
      type: DataTypes.DOUBLE,
    },
    modified_on: {
      type: DataTypes.DOUBLE,
    },
    created_by: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    modified_by: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'bulk_upload',
    timestamps: false,
    hooks: {
      beforeValidate: (instance) => {
        convertEmptyStringsToNull(instance);
      },
      beforeSave: (instance) => {
        beforeSave(instance);
      },
    },
  }
);

sequelize.sync();
export default BulkUploadModel;

  