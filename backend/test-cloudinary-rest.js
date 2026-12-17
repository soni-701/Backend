import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import FormData from "form-data";
import axios from "axios";

dotenv.config();

const imagePath = path.resolve("public/temp/nature.jpg");

const timestamp = Math.floor(Date.now() / 1000);

const signatureString = `timestamp=${timestamp}${process.env.CLOUDINARY_API_SECRET}`;

const signature = crypto
    .createHash("sha1")
    .update(signatureString)
    .digest("hex");

const form = new FormData();

form.append("file", fs.createReadStream(imagePath));
form.append("api_key", process.env.CLOUDINARY_API_KEY);
form.append("timestamp", timestamp);
form.append("signature", signature);

try {
    const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        form,
        {
            headers: form.getHeaders()
        }
    );

    console.log("UPLOAD SUCCESS:", response.data.secure_url);

} catch (error) {
    console.log("STATUS:", error.response?.status);
    console.log("ACTUAL ERROR:", error.response?.data);
    console.log("HEADERS:", error.response?.headers);
}