import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import * as fs from "fs";
import * as path from "path";

const s3Client = new S3Client({
  region: "ap-southeast-2",
});

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const mimTypes: Record<string, string> = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".zip": "application/zip",
  };

  return mimTypes[ext] || "application/octet-stream";
}

async function uploadFileToS3Folder(
  bucketName: string,
  s3Folder: string,
  localFilepath: string,
): Promise<void> {
  const fileName = path.basename(localFilepath);

  const cleanFolder = s3Folder.replace(/\/+$/, "");

  const s3Key = cleanFolder ? `${cleanFolder}/${fileName}` : fileName;
  const fileStream = fs.createReadStream(localFilepath);

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: s3Key,
    Body: fileStream,
    ContentType: getContentType(fileName),
  });

  try {
    await s3Client.send(command);
    console.log(`File uploaded successfully, ${fileName}`);
  } catch (error) {
    console.log(`Unable to upload the file ${fileName}`);
    throw error;
  }
}

uploadFileToS3Folder(
  "local-file-upload-practice",
  "uploadedFiles",
  "C:\\Users\\SubhashPandit\\Downloads\\index.html",
);
