'use client';

import { CldImage, CldUploadButton, CldUploadWidget, CloudinaryUploadWidgetInfo } from 'next-cloudinary';
import { useState } from 'react';

export default function About() {
    const [upload, setUpload] = useState<CloudinaryUploadWidgetInfo | null>(null);
    const [loading, setLoading] = useState(false);
    return (
        <div>
            <CldUploadButton
                uploadPreset="ml_default"
                onSuccess={(result) => {
                    if (result.info && typeof result.info !== 'string') {
                        setUpload(result.info);
                        console.log(result.info);

                    }
                }}
            >
                Upload Image
            </CldUploadButton>

            {upload && (
                <div>
                    <p>Uploaded Image: {upload.url}</p>
                    <p>Public Id: {upload.public_id}</p>
                    <CldImage
                        alt="Image example"
                        src= {upload.public_id}
                        width={800}
                        height={600}
                    ></CldImage>
                </div>
            )}
        </div>
    );
};
