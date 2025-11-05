# 📦 File Upload System (Local + AWS S3)

This project is a **Node.js + Express** application that provides APIs to **upload, download, list, and delete files** using either **local storage** or **Amazon S3**.  
It’s built using **Multer** for file handling and **AWS SDK v3** for S3 integration.

---

## 🚀 Features

- Upload files to **local storage** or **S3 bucket**
- List all uploaded files (from local or S3)
- Download specific files
- Delete files from storage
- Move files from local to S3
- File validation (JPEG, PNG, PDF)
- File size limit (5MB)
- Auto-generates unique file names
- Serves local uploads via public `/uploads` route

---

## 📁 Folder Overview

src/
├── controllers/
│ └── file.controller.js # Handles upload, list, download, delete logic
├── routes/
│ └── file.routes.js # All file-related API endpoints
├── middlewares/
│ └── multer.js # Multer configuration for file handling
├── services/
│ └── s3.service.js # AWS S3 upload, download, delete helpers
├── utils/
│ └── storage.js # Handles storage mode selection
└── app.js # Express app setup


---

## 🧠 API Routes Overview

### 🔹 Upload File

POST /upload?storage=local
POST /upload?storage=s3

Uploads a single file either to local `/uploads` folder or S3 bucket.

---

### 🔹 Get All Files

GET /files?storage=local
GET /files?storage=s3

Lists all files available in local or S3 storage.

---

### 🔹 Download File

GET /download/:filename

Downloads a specific file from local or generates a signed URL from S3.

---

### 🔹 Delete File

DELETE /delete/:filename

Deletes a specific file from local folder or S3 bucket.

---

### 🔹 Move File from Local to S3

POST /move-to-s3/:filename

Uploads a local file to S3 and removes it from local storage.

---

## 🧩 How It Works

1. The **Multer middleware** processes incoming file uploads.  
2. Depending on the `storage` query (`local` or `s3`), files are saved locally or uploaded to S3.  
3. When stored locally, files are accessible through:
http://localhost:4000/uploads/:fileName
4. When stored in S3, a public URL or signed download link is returned.

---

## 🛠 Technologies Used

- Node.js  
- Express.js  
- Multer  
- AWS SDK v3  
- dotenv  
- fs / path  

---

## 📜 Summary

This API is a simple, modular, and scalable solution for handling file uploads in Node.js, supporting both local and cloud (AWS S3) storage options. It’s ideal for projects needing flexible file management like dashboards, CMS, or admin panels.

