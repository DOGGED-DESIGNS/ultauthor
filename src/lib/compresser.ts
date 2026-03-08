import imageCompression from "browser-image-compression";
import { uploadFiles } from "./uploadthing";
import { sha256 } from "hash-wasm";

async function hashFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  return await sha256(bytes);
}

export const fileHashCompresser = async (file: File | null) => {
  if (file) {
    const compressed = await imageCompression(file, {
      maxSizeMB: 1, // target max size (in MB)
      maxWidthOrHeight: 1600, // prevent huge dimensions
      useWebWorker: true,
      fileType: "image/webp", // force webp
      // onProgress: (p) => onProgress?.({ progress: p }),
    });

    const webpFile = new File(
      [compressed],
      file.name.replace(/\.\w+$/, ".webp"),
      { type: "image/webp" },
    );

    try {
      console.log(`file type oo ${webpFile.type}`);

      const hash = await hashFile(webpFile);

      const res = await fetch("/api/image-exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hash }),
      });

      const { exists, url }: { exists: boolean; url: string } =
        await res.json();

      // 3️⃣ If it already exists → skip UploadThing 🎯
      if (exists && url) {
        return url;
      }

      const upload = await uploadFiles("imageUploader", {
        files: [webpFile],
        input: { hash },
        // onUploadProgress: ({ progress }) =>
        //   onProgress?.({ progress: Math.round(progress / 10) * 10 }),
      });

      if (!upload?.[0]) throw new Error("upload fail");
      return upload[0].ufsUrl;
    } catch (err) {
      throw err;
    }
  }
};
