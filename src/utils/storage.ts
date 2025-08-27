import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export function uploadToS3(bucket: string, key: string, body: Buffer | string) {
  try {
    const params = {
      Bucket: bucket,
      Key: key,
      Body: body
    };
    return s3.upload(params).promise();
  } catch (error) {
    console.error('Error uploading to S3:', error);
  }
}

export function getFromS3(bucket: string, key: string) {
  try {
    const params = {
      Bucket: bucket,
      Key: key
    };
    return s3.getObject(params).promise();
  } catch (error) {
    console.error('Error getting from S3:', error);
  }
}