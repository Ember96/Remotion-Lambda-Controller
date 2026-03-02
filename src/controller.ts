import { renderMediaOnLambda } from '@remotion/lambda/client';

export const handler = async (event: any) => {
    const {
        region,
        functionName,
        serveUrl,
        inputProps,
        composition = 'HelloWorld'
    } = event;

    try {
        console.log('Starting render with:', JSON.stringify({ region, functionName, serveUrl, composition }));

        const result = await renderMediaOnLambda({
            region: region,
            functionName: functionName,
            serveUrl: serveUrl,
            composition: composition,
            inputProps: inputProps || {},
            codec: 'h264',
        });

        console.log('Render result:', result);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Render started successfully',
                renderId: result.renderId,
                bucketName: result.bucketName,
            }),
        };
    } catch (err: any) {
        console.error('Render failed:', err);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: err.message,
                stack: err.stack
            }),
        };
    }
};
