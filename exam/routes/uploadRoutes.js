const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multer");
const uploadController = require("../controllers/uploadController");

// Single file
router.post("/upload-single", upload.single("file"), uploadController.uploadSingle);

// Multiple files from same field
router.post("/upload-multiple", upload.array("files", 10), uploadController.uploadMultiple);

// Multiple fields with multiple files
router.post(
  "/upload-fields",
  upload.fields([
    { name: "images", maxCount: 5 },
    { name: "documents", maxCount: 5 },
  ]),
  uploadController.uploadMultipleFields
);

module.exports = router;
