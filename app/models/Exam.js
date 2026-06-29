
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const Exam = sequelize.define('Exam', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
   exam_setting_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  student_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
   question_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
   answer: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  is_correct: {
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
  tableName: 'exams',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
Exam.beforeUpdate(instance => {
  instance.updated_at = moment().utc().format('YYYY-MM-DD HH:mm:ss');
});

module.exports = Exam;
