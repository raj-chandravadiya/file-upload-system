import fs from "fs";
import path from "path";
import {
    uploadToS3,
    listLocalFiles,
    listS3Files,
    getSignedS3Url,
    deleteLocalFile,
    deleteS3File,
    migrateLocalToS3,
} from "../utils/file-utils.js";
import { getStorageModeFromRequest, STORAGE_MODES } from "../config/storage.js";

export const uploadFile = async (req, res) => {
    try {
        const storage = getStorageModeFromRequest(req);

        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        if (storage === STORAGE_MODES.S3) {
            const result = await uploadToS3(req.file);
            fs.unlinkSync(req.file.path); // deletes file from local
            return res.json({ storage, ...result });
        }

        res.json({
            storage,
            fileName: req.file.filename,
            size: req.file.size,
            url: `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const listFiles = async (req, res) => {
    try {
        const local = listLocalFiles();
        const s3 = await listS3Files();
        res.json([...local, ...s3]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getFile = async (req, res) => {
    const filename = req.params.filename;
    const localPath = path.join("uploads", filename);

    try {
        if (fs.existsSync(localPath)) {
            const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${filename}`;
            return res.json({
                storage: "local",
                fileName: filename,
                downloadUrl: fileUrl,
            });
        } else {
            const s3Url = await getSignedS3Url(filename);
            return res.json({
                storage: "s3",
                fileName: filename,
                downloadUrl: s3Url,
            });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const deleteFile = async (req, res) => {
    const filename = req.params.filename;
    const localPath = path.join("uploads", filename);
    try {
        if (fs.existsSync(localPath)){
            deleteLocalFile(filename);
        } else {
            await deleteS3File(filename);
        }
        res.json({ message: "File deleted successfully", filename });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const migrateFile = async (req, res) => {
    const filename = req.params.filename;
    try {
        const result = await migrateLocalToS3(filename);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
