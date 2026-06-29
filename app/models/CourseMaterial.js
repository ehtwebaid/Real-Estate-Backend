
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const CourseMaterial = sequelize.define('CourseMaterial', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  course_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  file: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
   originalName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  file_type: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  video_thumbnail: {
    type: DataTypes.STRING(255),
    allowNull: true,
    defaultValue: null
  },
  created_by: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('A', 'I', 'D'),
    allowNull: true,
    defaultValue: 'A',
    comment: 'A=>Active, I=>Inactive, D=>Deleted',
  },

  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

}, {
  tableName: 'course_materials',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
CourseMaterial.beforeUpdate(instance => {
  instance.updated_at = moment().utc().format('YYYY-MM-DD HH:mm:ss');
});

module.exports = CourseMaterial;
