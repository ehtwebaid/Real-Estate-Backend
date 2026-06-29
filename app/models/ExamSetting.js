
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const ExamSetting = sequelize.define('ExamSetting', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
   course_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  student_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  total_question: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  mark_per_question: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  min_percent: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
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
    defaultValue: DataTypes.NOW
  },

  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },

}, {
  tableName: 'exam_settings',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
ExamSetting.beforeUpdate(instance => {
  instance.updated_at = DataTypes.NOW;
});

module.exports = ExamSetting;
