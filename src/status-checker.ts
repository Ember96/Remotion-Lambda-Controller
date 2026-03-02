import { S3Client, HeadObjectCommand } from '@aws-sdk/client-s3';

export const handler = async (event: any) => {
    const { bucketName, renderId, region = 'us-east-1' } = event;

    const s3 = new S3Client({ region });
    const key = `renders/${renderId}/out.mp4`;

    try {
        await s3.send(new HeadObjectCommand({
            Bucket: bucketName,
            Key: key
        }));

        // Video exists!
        const videoUrl = `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;

        return {
            statusCode: 200,
            body: JSON.stringify({
                status: 'complete',
                videoUrl,
                message: 'Video is ready'
            })
        };
    } catch (err: any) {
        if (err.name === 'NotFound') {
            return {
                statusCode: 202,
                body: JSON.stringify({
                    status: 'pending',
                    message: 'Video is still rendering'
                })
            };
        }
        throw err;
    }
};
