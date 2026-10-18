import React from "react";


// ---------------- QR code and logo sources -----------------
const QR_SRC = (ticketId: string) => {
  return `https://i.postimg.cc/ncynZTbP/qr-code.webp/?size=200x200&data=${ticketId}`;
};

// Logo
const LOGO_SRC = "https://i.postimg.cc/bYTPsnHm/shʿar-rhal-removebg-preview.png"; // ← غيّر هذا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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//Z";

export interface TicketData {
  passengerName: string;
  passengerEmail: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  trainNumber: string;
  seatClass: string;
  passengers: number;
  price: number;
  status: string;
}

// ----------------- Load jsPDF dynamically -----------------
async function loadJsPDF(): Promise<any> {
  if ((window as any).jspdf) return (window as any).jspdf.jsPDF;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    script.onload = () => resolve((window as any).jspdf.jsPDF);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// ----------------- Generate PDF blob -----------------
export async function generateTicketPDF(ticket: TicketData): Promise<Blob> {
  const jsPDF = await loadJsPDF();
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  // ---- Background ----
  doc.setFillColor(245, 240, 232);
  doc.rect(0, 0, 210, 297, "F");

  // ---- Ticket card ----
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(26, 42, 74);
  doc.setLineWidth(0.6);
  doc.roundedRect(15, 20, 180, 120, 6, 6, "FD");

  // ----------------- Dashed divider -----------------
  doc.setLineDash([3, 2]);
  doc.setDrawColor(192, 207, 224);
  doc.line(68, 20, 68, 140);
  doc.setLineDash([]);

  // ----------------- QR Code -----------------
  try {
    doc.addImage(QR_SRC, "WEBP", 20, 35, 42, 42);
  } catch {}
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(26, 42, 74);
  doc.text("Scan QR at boarding", 41, 86, { align: "center" });

  // ----------------- Logo -----------------
  try {
    doc.addImage(LOGO_SRC, "JPEG", 130, 25, 55, 18);
  } catch {}

  // ----------------- Title (right side) -----------------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(26, 42, 74);
  // Arabic text via LTR workaround
  doc.text("Train Boarding Pass", 195, 28, { align: "right" });
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(106, 144, 168);
  doc.text("Rihal Train Ticket System", 195, 34, { align: "right" });

  // ----------------- Horizontal rule -----------------
  doc.setDrawColor(26, 42, 74);
  doc.setLineWidth(0.8);
  doc.line(72, 50, 193, 50);

  // ----------------- Fields grid -----------------
  const fields = [
    { label: "Passenger Name",   value: ticket.passengerName },
    { label: "Train Number",     value: ticket.trainNumber },
    { label: "From",             value: ticket.from },
    { label: "To",               value: ticket.to },
    { label: "Travel Date",      value: ticket.date },
    { label: "Departure / Arr.", value: ticket.departureTime + " - " + ticket.arrivalTime },
    { label: "Seat Class",       value: ticket.seatClass },
    { label: "Passengers",       value: String(ticket.passengers) },
  ];

  const colW  = 60;
  const rowH  = 16;
  const startX = 74;
  const startY = 56;

  fields.forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x   = startX + col * (colW + 4);
    const y   = startY + row * rowH;

    // Box
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(208, 220, 232);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, colW, rowH - 2, 2, 2, "FD");

    // Label
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(26, 42, 74);
    doc.text(f.label, x + 3, y + 4.5);

    // Value
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(26, 42, 74);
    doc.text(String(f.value), x + 3, y + 10);
  });

  // ----------------- Total Price (highlighted) -----------------
  const priceX = startX;
  const priceY = startY + 4 * rowH;
  doc.setFillColor(26, 42, 74);
  doc.setDrawColor(26, 42, 74);
  doc.roundedRect(priceX, priceY, colW * 2 + 4, rowH - 2, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(148, 180, 193);
  doc.text("Total Price", priceX + 3, priceY + 5);
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text(ticket.price + " SAR", priceX + (colW * 2 + 4) / 2, priceY + 11.5, { align: "center" });

  // ----------------- Footer -----------------
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(106, 144, 168);
  doc.text(
    "Thank you for using Rihal Train Booking System  •  www.rihal.com",
    105, 155, { align: "center" }
  );

  return doc.output("blob");
}

// ----------------- Download PDF locally -----------------
export async function downloadTicketPDF(ticket: TicketData): Promise<void> {
  const blob = await generateTicketPDF(ticket);
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `ticket-${ticket.trainNumber}-${ticket.passengerName}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}

// ----------------- Print ticket in new window -----------------
export function printTicket(ticket: TicketData): void {
  const html = buildTicketHTML(ticket);
  const win  = window.open("", "_blank", "width=800,height=600");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.onload = () => { win.print(); };
}

// ----------------- Send via EmailJS (simple text + download PDF) -----------------
export async function sendTicketEmail(ticket: TicketData): Promise<void> {
  const SERVICE_ID  = "service_4tjv3zn";
  const TEMPLATE_ID = "template_2zs90ze";
  const PUBLIC_KEY  = "_MhZkMrmPp3l597rf";

  if (!(window as any).emailjs) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      script.onload = () => { (window as any).emailjs.init(PUBLIC_KEY); resolve(); };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  } else {
    (window as any).emailjs.init(PUBLIC_KEY);
  }

  // Send simple confirmation email
  await (window as any).emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    to_email:       ticket.passengerEmail,
    to_name:        ticket.passengerName,
    train_number:   ticket.trainNumber,
    from_station:   ticket.from,
    to_station:     ticket.to,
    travel_date:    ticket.date,
    departure_time: ticket.departureTime,
    arrival_time:   ticket.arrivalTime,
    seat_class:     ticket.seatClass,
    passengers:     String(ticket.passengers),
    total_price:    ticket.price + " SAR",
  });

  // Also download PDF locally
  await downloadTicketPDF(ticket);
}

// ----------------- HTML ticket (for print fallback) -----------------
function buildTicketHTML(ticket: TicketData): string {
  return `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Segoe UI',Arial,sans-serif; background:#f5f0e8; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; padding:40px 20px; }
  .ticket { background:#fff; border:2px solid #1a2a4a; border-radius:16px; width:680px; max-width:100%; display:flex; overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.12); }
  .stub { width:200px; flex-shrink:0; border-left:2px dashed #c0cfe0; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:28px 16px; background:#f8fafc; }
  .stub img.qr { width:130px; height:130px; border:2px solid #1a2a4a; border-radius:8px; padding:6px; background:#fff; }
  .stub-note { margin-top:14px; font-size:12px; color:#1a2a4a; font-weight:700; text-align:center; line-height:1.5; }
  .body { flex:1; padding:24px 28px; }
  .body-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px; }
  .body-header img.logo { width:90px; height:auto; }
  .body-title h1 { font-size:22px; font-weight:900; color:#1a2a4a; line-height:1.2; text-align:right; }
  .body-title p { font-size:12px; color:#6a90a8; margin-top:2px; text-align:right; }
  hr { border:none; border-top:2px solid #1a2a4a; margin:10px 0 16px; }
  .fields { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .field { border:1px solid #d0dce8; border-radius:8px; padding:10px 14px; }
  .field.highlight { background:#1a2a4a; color:#fff; }
  .field-label { font-size:12px; font-weight:700; color:#1a2a4a; margin-bottom:4px; }
  .field.highlight .field-label { color:#94b4c1; }
  .field-value { font-size:15px; font-weight:600; color:#1a2a4a; }
  .field.highlight .field-value { color:#fff; font-size:18px; }
  .footer { margin-top:28px; text-align:center; font-size:12px; color:#6a90a8; }
  @media print { body { background:#fff; padding:0; } @page { margin:1cm; } }
</style>
</head>
<body>
  <div class="ticket">
    <div class="stub">
      <img src="https://i.postimg.cc/ncynZTbP/qr-code.webp" alt="QR" class="qr"/>
      <div class="stub-note">يرجى مسح الرمز عند<br/>بوابة الصعود</div>
    </div>
    <div class="body">
      <div class="body-header">
        <img src="https://i.postimg.cc/bYTPsnHm/shʿar-rhal-removebg-preview.png" alt="Rihal" class="logo"/>
        <div class="body-title">
          <h1>تذكرة صعود<br/>القطار</h1>
          <p>نظام رحال لحجز وتأكيد التذاكر</p>
        </div>
      </div>
      <hr/>
      <div class="fields">
        <div class="field"><div class="field-label">اسم الراكب</div><div class="field-value">${ticket.passengerName}</div></div>
        <div class="field"><div class="field-label">القطار</div><div class="field-value">${ticket.trainNumber}</div></div>
        <div class="field"><div class="field-label">من</div><div class="field-value">${ticket.from}</div></div>
        <div class="field"><div class="field-label">إلى</div><div class="field-value">${ticket.to}</div></div>
        <div class="field highlight"><div class="field-label">السعر الكلي</div><div class="field-value">${ticket.price} ريال</div></div>
        <div class="field"><div class="field-label">تاريخ الحجز</div><div class="field-value">${ticket.date}</div></div>
      </div>
    </div>
  </div>
  <div class="footer">شكراً لكم لاستخدام نظام رحال لحجز التذاكر • www.rihal.com</div>
</body>
</html>`;
}
