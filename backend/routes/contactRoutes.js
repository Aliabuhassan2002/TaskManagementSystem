const express = require("express");
const router = express.Router();
const {
  submitContactForm,
  getContactSubmissions,
  getContactSubmission,
  respondToContact,
  deleteContactSubmission,
} = require("../controllers/contactController");
const { protect, authorize } = require("../middlewares/auth");

// Public route - anyone can submit contact form
router.post("/submit", submitContactForm);

// Protected admin routes
router.get("/submissions", protect, authorize("admin"), getContactSubmissions);
router.get(
  "/submissions/:id",
  protect,
  authorize("admin"),
  getContactSubmission
);
router.put(
  "/submissions/:id/respond",
  protect,
  authorize("admin"),
  respondToContact
);
router.delete(
  "/submissions/:id",
  protect,
  authorize("admin"),
  deleteContactSubmission
);

module.exports = router;
