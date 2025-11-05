import express from "express";
import { upload } from "../middleware/multer-config.js";
import {
    uploadFile,
    listFiles,
    getFile,
    deleteFile,
    migrateFile,
} from "../controllers/file.controller.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadFile);
router.get("/files", listFiles);
router.get("/files/:filename", getFile);
router.delete("/files/:filename", deleteFile);
router.post("/migrate/:filename", migrateFile);

export default router;
