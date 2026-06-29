
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const Question = sequelize.define('Question', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  course_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },

  question_set: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
answer_type: {
    type: DataTypes.ENUM('O', 'B'),
    allowNull: true,
    defaultValue: 'O',
    comment: 'O=>Options, B=>Boolean',
  },
  question: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
   question_file: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  answer_option: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: null
  },

  correct_option: {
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
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

}, {
  tableName: 'questions',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
Question.beforeUpdate(instance => {
  instance.updated_at = moment().utc().format('YYYY-MM-DD HH:mm:ss');
});

module.exports = Question;
