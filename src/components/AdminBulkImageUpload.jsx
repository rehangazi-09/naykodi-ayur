import imageCompression from "browser-image-compression";
import { supabase } from "../services/supabase";

export default function AdminBulkImageUpload() {

  async function handleImages(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    for (const file of files) {
      const optimized = await compressImage(file);
      await uploadSingleImage(optimized, file.name);
    }

    alert("Images uploaded & optimized successfully");
  }

  async function compressImage(file) {
    const options = {
      maxSizeMB: 0.3,          // ~300KB
      maxWidthOrHeight: 1200,  // resize
      useWebWorker: true
    };

    return await imageCompression(file, options);
  }

  async function uploadSingleImage(file, originalName) {
    const cleanName = originalName
      .replace(/\.[^/.]+$/, "")
      .replace(/-\d+$/, "")
      .trim();

    const { data: product } = await supabase
      .from("products")
      .select("id, images")
      .ilike("name", cleanName)
      .single();

    if (!product) {
      console.warn("No product found for", originalName);
      return;
    }

    const fileExt = file.type.split("/")[1];
    const fileName = `${Date.now()}.${fileExt}`;
    const path = `${product.id}/${fileName}`;

    const { error } = await supabase.storage
      .from("product-images")
      .upload(path, file, { upsert: true });

    if (error) {
      console.error("Upload failed", error);
      return;
    }

    const publicUrl = supabase.storage
      .from("product-images")
      .getPublicUrl(path).data.publicUrl;

    const updatedImages = [...(product.images || []), publicUrl];

    await supabase
      .from("products")
      .update({
        images: updatedImages,
        image: updatedImages[0]
      })
      .eq("id", product.id);
  }

  return (
    <div className="admin-bulk glass">
      <h3>Bulk Image Upload (Auto Optimized)</h3>

      <p>
        Images will be automatically resized and compressed
        for best performance.
      </p>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleImages}
      />
    </div>
  );
}
