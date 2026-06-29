const express = require("express");
const router = express.Router();
const uploadFile = require("../app/common/uploadFile");
const path = require('path');
const AuthMiddleware = require("../app/middleware/AuthMiddleware");
const AuthController = require("../app/controllers/admin/AuthController");
const CourseController = require("../app/controllers/admin/CourseController");
const QuestionController = require("../app/controllers/admin/QuestionController");
const StudentController = require("../app/controllers/admin/StudentController");
const DashboardController = require("../app/controllers/admin/DashboardController");


const uploadMaterial = uploadFile({
  dest: 'uploads/course_materials',
  allowedExtensions: ['.mp4', '.aveq','.pdf'],
  fieldName: 'files',
  maxSizeMB: 5
});
const uploadQuestion = uploadFile({
  dest: 'uploads/questions',
  allowedExtensions: ['.jpg', '.jpeg', '.png', '.svg','.webp'],
  fieldName: 'question_file',
  maxSizeMB: 1
});
router.post("/login",AuthController.login);
router.post("/course/save",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.addCourse);
router.post("/course/list",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.listCourse);
router.post("/course/change-status",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.changeStatus);
router.post("/course/material/create",uploadMaterial,AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.addCourseMaterial);
router.post("/course/material/remove",uploadMaterial,AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.deleteMaterial);
router.post("/course/view",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.viewCourse);
router.post("/course/exam-setting",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),CourseController.setExamSetting);

router.post("/question/save",uploadQuestion,AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),QuestionController.addQuestion);
router.post("/question/view",uploadQuestion,AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),QuestionController.viewQuestion);
router.post("/question/remove",uploadQuestion,AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),QuestionController.deleteQuestion);

router.post("/student/list",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),StudentController.listStudent);
router.post("/student/change-status",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),StudentController.changeStatus);
router.post("/student/view",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),StudentController.viewStudent);
router.post("/student/update",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),StudentController.updateStudent);
router.post("/update-profile",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),StudentController.updateProfile);

router.post("/dashboard/summary",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),DashboardController.dashboardSummary);
router.post("/dashboard/populate-chart",AuthMiddleware.checkAuth,AuthMiddleware.checkRole(["A"]),DashboardController.studentEnrollmentChart);

module.exports = router;
