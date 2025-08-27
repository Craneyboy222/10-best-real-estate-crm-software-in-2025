import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';
import logger from '../utils/logger';

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

const s3 = new AWS.S3();

export class FileService {
  public upload = multer({
    storage: multerS3({
      s3: s3,
      bucket: process.env.S3_BUCKET_NAME,
      acl: 'public-read',
      key: function (req, file, cb) {
        cb(null, Date.now().toString() + '-' + file.originalname);
      }
    })
  });

  public deleteFile(fileKey: string) {
    try {
      s3.deleteObject({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileKey
      }, (error, data) => {
        if (error) {
          logger.error('Error deleting file from S3', error);
        }
      });
    } catch (error) {
      logger.error('Error in deleteFile method', error);
    }
  }
}