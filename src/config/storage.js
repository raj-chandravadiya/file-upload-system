import dotenv from "dotenv";
dotenv.config();

export const STORAGE_MODES = {
    LOCAL: "local",
    S3: "s3"
};

export const getStorageModeFromRequest = (req) => {
    return req.query.storage === STORAGE_MODES.S3 ? STORAGE_MODES.S3 : STORAGE_MODES.LOCAL;
};
