import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateInvoice(order) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Naykodi Ayurvedic", 14, 20);

  doc.setFontSize(12);
  doc.text(`Invoice #: ${order.id}`, 14, 30);
  doc.text(`Date: ${new Date(order.created_at).toLocaleDateString()}`, 14, 36);

  doc.text("Bill To:", 14, 48);
  doc.text(order.shipping.name, 14, 54);
  doc.text(order.shipping.address, 14, 60);
  doc.text(
    `${order.shipping.city} - ${order.shipping.pincode}`,
    14,
    66
  );
  doc.text(`Phone: ${order.shipping.phone}`, 14, 72);

  autoTable(doc, {
    startY: 85,
    head: [["Product", "Qty", "Price", "Total"]],
    body: order.items.map(i => [
      i.name,
      i.qty,
      `₹${i.price}`,
      `₹${i.price * i.qty}`
    ])
  });

  doc.text(
    `Grand Total: ₹${order.total}`,
    14,
    doc.lastAutoTable.finalY + 12
  );

  doc.save(`Invoice-${order.id}.pdf`);
}
