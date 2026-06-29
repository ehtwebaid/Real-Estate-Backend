const sequelize = require('../../config/db');
const User = require('./User');
const Course = require('./Course');
const CourseMaterial = require('./CourseMaterial');
const Exam = require('./Exam');
const ExamSetting = require('./ExamSetting');
const Question = require('./Question');
// Course ↔ CourseMaterial
Course.hasMany(CourseMaterial, {
  as: "course_materials",
  foreignKey: "course_id",
});
CourseMaterial.belongsTo(Course, {
  as: "course",
  foreignKey: "course_id",
});

// Course ↔ Question
Course.hasMany(Question, {
  as: "questions",
  foreignKey: "course_id",
});
Question.belongsTo(Course, {
  as: "course",
  foreignKey: "course_id",
});

// Question ↔ Exam
Question.hasMany(Exam, {
  as: "exams",
  foreignKey: "question_id",
});
Exam.belongsTo(Question, {
  as: "question",
  foreignKey: "question_id",
});

// User ↔ Exam
User.hasMany(Exam, {
  as: "exams",
  foreignKey: "student_id",
});
Exam.belongsTo(User, {
  as: "student",
  foreignKey: "student_id",
});


const db = {
  sequelize,
  User,
  Course,
  CourseMaterial,
  Exam,
  ExamSetting,
  Question
};

const syncDB = async () => {
  try {
    await sequelize.sync({ alert: true });
    console.log('✅ All models synced to MySQL.');
  } catch (err) {
    console.error('❌ DB sync failed:', err);
  }
};

module.exports = { db, syncDB };
