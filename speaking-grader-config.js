// ============================================================================
// CẤU HÌNH SUPABASE CHO HỆ THỐNG NỘP BÀI & CHẤM ĐIỂM TOEIC SPEAKING
// Dùng chung hạ tầng Supabase + Edge Function (swift-worker) & Tài khoản Giáo viên
// với hệ thống VSTEP Speaking Mock Tests của Miss Nguyệt.
// Quy ước phân tách test_id:
//   - 1..199  : VSTEP Speaking Mock Tests / Full Mock Tests
//   - 201..206: TOEIC Speaking — Part 01 (Practice 01..06)
//   - 211..249: TOEIC Speaking — Part 02..05
//   - 251..299: TOEIC Speaking — CBT Mock Tests
// ============================================================================

window.VSTEP_SPEAKING_GRADER_CONFIG = {
  url: "https://fgovkepicbypvjvpcvvh.supabase.co",
  anonKey: "sb_publishable_J7qL3xx5El3vdZSANHz2tw_8olX8ejq",
  edgeFunctionName: "swift-worker",
  releaseDelayHours: 8,
  teacherEmail: "nguyetphamforwork@gmail.com",
  teacherPageUrl: "teacher-grading.html",
  minTestIdFilter: 200
};
