import { createReadStream, unlink } from "fs";
import multer from "multer";
import path from "path";
import {
  S3Client,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { existsSync, mkdirSync } from "fs";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";

dotenv.config();

// ==============================
// CHECK ENV VARIABLES
// ==============================

if (
  !process.env.AWS_ACCESS_KEY ||
  !process.env.AWS_SECRET_KEY ||
  !process.env.CONTENT_IMAGES_BUCKET
) {
  throw new Error("❌ Missing AWS environment variables");
}

// ==============================
// ALLOWED MIME TYPES
// ==============================

const allowedMimeTypes = [
  // Images
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/heic",
  "image/heif",

  // Videos
  "video/mp4",
  "video/quicktime",
  "video/x-msvideo",
  "video/x-matroska",

  // PDF
  "application/pdf",
];

// ==============================
// MULTER STORAGE
// ==============================

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const uploadPath = "uploads/";

    if (!existsSync(uploadPath)) {
      mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },

  filename: (_req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      uuidv4() +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

// ==============================
// FILE FILTER
// ==============================

const fileFilter = (
  _req: any,
  file: Express.Multer.File,
  cb: any
) => {
  console.log("Uploaded file mimetype:", file.mimetype);

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Unsupported file type. Only images, videos and PDFs are allowed."
      ),
      false
    );
  }
};

// ==============================
// MULTER EXPORT
// ==============================

export const upload = multer({
  storage,
  fileFilter,

  limits: {
    fileSize: 1024 * 1024 * 500, // 500MB
  },
});

// ==============================
// AWS S3 CONFIG
// ==============================

const REGION = process.env.REGION || "ap-south-1";

const IMAGE_VIDEO_BUCKET =
  process.env.CONTENT_IMAGES_BUCKET;

const s3Client = new S3Client({
  region: REGION,

  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});

// ==============================
// UPLOAD MEDIA FILE
// ==============================

export async function uploadMediaFile(
  file: Express.Multer.File
) {
  try {
    const inputPath = file.path;

    const isVideo = file.mimetype.startsWith("video/");
    const isImage = file.mimetype.startsWith("image/");
    const isPdf = file.mimetype === "application/pdf";

    if (!isVideo && !isImage && !isPdf) {
      throw new Error(
        "Unsupported file type. Only images, videos and PDFs are allowed."
      );
    }

    const fileExtension = path.extname(
      file.originalname
    );

    let folder = "files";

    if (isVideo) {
      folder = "videos";
    } else if (isImage) {
      folder = "images";
    } else if (isPdf) {
      folder = "pdfs";
    }

    const finalFileName = `${folder}/${uuidv4()}${fileExtension}`;

    const stream = createReadStream(inputPath);

    const parallelUpload = new Upload({
      client: s3Client,

      params: {
        Bucket: IMAGE_VIDEO_BUCKET,
        Key: finalFileName,
        Body: stream,
        ContentType: file.mimetype,
        CacheControl: "max-age=31536000",
      },

      queueSize: 4,
      partSize: 5 * 1024 * 1024,
      leavePartsOnError: false,
    });

    parallelUpload.on(
      "httpUploadProgress",
      (progress: any) => {
        console.log(
          `Uploading ${finalFileName}: ${progress.loaded} / ${progress.total}`
        );
      }
    );

    const result = await parallelUpload.done();

    // cleanup local file
    unlink(inputPath, () => {});

    return {
      success: true,
      url: result.Location,
      key: finalFileName,
    };
  } catch (error) {
    console.error("❌ Upload error:", error);
    throw error;
  }
}

// ==============================
// UPLOAD USING FILE PATH
// ==============================

export async function uploadMediaFileUsingPath(
  filePath: string,
  newName: string,
  mimeType: string = "application/pdf"
) {
  try {
    const fileStream = createReadStream(filePath);

    const upload = new Upload({
      client: s3Client,

      params: {
        Bucket: IMAGE_VIDEO_BUCKET,
        Key: newName,
        Body: fileStream,
        ContentType: mimeType,
        CacheControl: "max-age=31536000",
      },
    });

    const result = await upload.done();

    return {
      success: true,
      url: result.Location,
      key: newName,
    };
  } catch (error) {
    console.error("❌ Upload using path error:", error);
    throw error;
  }
}

// ==============================
// DELETE MEDIA FILE
// ==============================

export async function deleteMediaFile(
  fileName: string
) {
  try {
    const command = new DeleteObjectCommand({
      Bucket: IMAGE_VIDEO_BUCKET,
      Key: fileName,
    });

    const response = await s3Client.send(command);

    return {
      success: true,
      response,
    };
  } catch (error) {
    console.error("❌ Delete error:", error);
    throw error;
  }
}