import { supabase } from "../services/supabase";
import Papa from "papaparse";

export default function AdminBulkUpload() {

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        await uploadProducts(results.data);
      }
    });
  }

  async function uploadProducts(rows) {
    const products = rows.map((row, index) => {
      try {
        return {
          name: row.name,
        price: Number(row.price),
        image: row.image || "/placeholder/product.jpg",
        category: row.category,
        brand: row.brand,
        sku: row.sku || null,
        mrp: row.mrp ? Number(row.mrp) : null,
        concern: row.concern,
        is_featured: row.is_featured === "true",
        short_description: row.short_description,
        description: row.description,
        ingredients: row.ingredients,
        usage: row.usage,
        benefits: row.benefits
          ? row.benefits.split("|").map(b => b.trim())
          : []
        };
      } catch {
        console.warn("Invalid row", index);
        return null;
      }
    }).filter(Boolean);

    if (!products.length) {
      alert("No valid products found");
      return;
    }

    const { error } = await supabase
      .from("products")
      .insert(products);

    if (error) {
      alert("Upload failed");
      console.error(error);
    } else {
      alert(`${products.length} products uploaded successfully`);
    }
  }

  return (
    <div className="admin-bulk glass">
      <h3>Bulk Upload Products</h3>

      <p>
        Upload CSV / Excel file using the provided template.
      </p>

      <input
        type="file"
        accept=".csv"
        onChange={handleFile}
      />

      <a
        href="/product-template.csv"
        download
        className="download-template"
      >
        Download Template
      </a>
    </div>
  );
}
