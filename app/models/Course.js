
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const Course = sequelize.define('Course', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },

  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
   slug: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  total_question: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
   instruction: {
    type: DataTypes.TEXT,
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
  publish_status: {
    type: DataTypes.ENUM('Y', 'N'),
    allowNull: true,
    defaultValue: 'N',
    comment: 'Y=>Yes, N=>No',
  },
  class_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('A', 'I', 'D'),
    allowNull: true,
    defaultValue: 'A',
    comment: 'A=>Active, I=>Inactive, D=>Deleted',
  },
  created_by: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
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
  tableName: 'courses',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
Course.beforeUpdate(instance => {
  instance.updated_at = moment().utc().format('YYYY-MM-DD HH:mm:ss');
});

module.exports = Course;
