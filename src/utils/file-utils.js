import fs from "fs";
import path from "path";
import { STORAGE_MODES } from "../config/storage.js";
import { s3Client } from "../config/s3.js";
import { PutObjectCommand, ListObjectsV2Command, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dotenv from "dotenv";

dotenv.config();

const BUCKET = process.env.AWS_BUCKET_NAME;

// Local file path helper
const localPath = (filename) => path.join("uploads", filename);

export const uploadToS3 = async (file) => {
    const fileContent = fs.readFileSync(file.path);
    const params = {
        Bucket: BUCKET,
        Key: file.filename,
        Body: fileContent,
        ContentType: file.mimetype
    };
    await s3Client.send(new PutObjectCommand(params));
    return {
        fileName: file.filename,
        location: `https://${BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${file.filename}`,
    };
};

export const listLocalFiles = () => {
    const files = fs.readdirSync("uploads").map((file) => {
        const stats = fs.statSync(localPath(file));
        return { storage: STORAGE_MODES.LOCAL, fileName: file, size: stats.size };
    });
    return files;
};

export const listS3Files = async () => {
    const data = await s3Client.send(new ListObjectsV2Command({ Bucket: BUCKET }));
    if (!data.Contents) return [];
    return data.Contents.map((f) => ({
        storage: STORAGE_MODES.S3,
        fileName: f.Key,
        size: f.Size,
    }));
};

export const getSignedS3Url = async (key) => {
    const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
    return await getSignedUrl(s3Client, command, { expiresIn: 60 });
};

export const deleteLocalFile = (filename) => {
    const file = localPath(filename);
    if (fs.existsSync(file)) fs.unlinkSync(file);
};

export const deleteS3File = async (filename) => {
    await s3Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: filename }));
};

export const migrateLocalToS3 = async (filename) => {
    const filePath = localPath(filename);
    if (!fs.existsSync(filePath)) throw new Error("File not found locally.");

    const fileContent = fs.readFileSync(filePath);
    await s3Client.send(
        new PutObjectCommand({
            Bucket: BUCKET,
            Key: filename,
            Body: fileContent,
        })
    );
    fs.unlinkSync(filePath);
    return { message: "File migrated to S3 successfully.", fileName: filename };
};
