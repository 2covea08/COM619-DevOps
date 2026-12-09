import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import type { UploadApiResponse } from "cloudinary";
import { auth } from "@/lib/auth"
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png"];

export async function POST(request: NextRequest) {
    try {
        const session = await auth.api.getSession({ headers: await headers() });
        if(!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const form = await request.formData();
        const file = form.get("file");

        if(!(file instanceof File)) {
            return NextResponse.json({ message: "No file provided" }, { status: 400 });
        }
        if(!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json({ message: "Please use a JPG or PNG file" });
        }
        if(file.size > MAX_SIZE) {
            return NextResponse.json({ message: "Image must be 5MB or smaller" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const result = await new Promise<UploadApiResponse>((resolve, reject) => {
            cloudinary.uploader
                .upload_stream(
                    { 
                        folder: `student-bites/profile/${session.user.id}`,
                        transformation: [{ width: 474, height: 474, crop: "fill", gravity: "auto" }], 
                    }, 
                    (err, res) => (err || !res ? reject(err ?? new Error("Upload failed")) : resolve(res))
                )
                .end(buffer);
        });

        return NextResponse.json({ url: result.secure_url, publicId: result.public_id }, { status: 200 });
    } catch(err) {
        console.error(err);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    };
};