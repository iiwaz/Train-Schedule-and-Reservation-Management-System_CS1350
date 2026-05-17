import React, { useState } from "react";

interface ReportModalProps {
  tickets: any[];
  username: string;
  onClose: () => void;
}

const LOGO_SRC = "https://i.postimg.cc/bYTPsnHm/shʿar-rhal-removebg-preview.png"
const MONTHS = [
  "يناير","فبراير","مارس","أبريل","مايو","يونيو",
  "يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"
];

const PRINT_CSS = `
          * { margin:0; padding:0; box-sizing:border-box; }
          body { font-family:'Segoe UI',Arial,sans-serif; direction:rtl; background:#fff; color:#1a2a4a; padding:32px; }
          .hdr { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px; }
          .logo { width:130px; height:auto; }
          .title-block { text-align:right; }
          .rpt-title { font-size:28px; font-weight:800; color:#1a2a4a; }
          .rpt-sub { font-size:13px; color:#6a90a8; margin-top:4px; }
          hr { border:none; border-top:3px solid #1a2a4a; margin:14px 0 20px; }
          .meta-row { display:flex; border:1px solid #d0dce8; border-radius:8px; overflow:hidden; margin-bottom:24px; }
          .meta-cell { flex:1; padding:12px 16px; border-left:1px solid #d0dce8; text-align:center; font-size:12px; color:#4a6a7a; }
          .meta-cell:last-child { border-left:none; }
          .meta-lbl { display:block; font-size:14px; color:#1a2a4a; margin-bottom:2px; font-weight:700; }
          table { width:100%; border-collapse:collapse; margin-bottom:12px; }
          thead tr { background:#1a2a4a; color:#fff; }
          thead th { padding:11px 14px; font-size:13px; font-weight:600; text-align:right; }
          tbody tr:nth-child(odd) { background:#f4f7fb; }
          tbody tr:nth-child(even) { background:#fff; }
          tbody td { padding:10px 14px; font-size:12px; color:#1a2a4a; border-bottom:1px solid #e8eef5; }
          .note { font-size:11px; color:#94b4c1; text-align:left; margin-bottom:16px; }
          .sum-row { display:flex; border:1px solid #d0dce8; border-radius:10px; overflow:hidden; margin-bottom:32px; }
          .sum-cell { flex:1; padding:16px; text-align:center; border-left:1px solid #d0dce8; }
          .sum-cell:last-child { border-left:none; }
          .sum-icon { width:40px; height:40px; border-radius:50%; background:#1a2a4a; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; font-size:18px; color:#fff; }
          .sum-lbl { font-size:13px; font-weight:700; color:#1a2a4a; }
          .sum-val { font-size:20px; font-weight:800; color:#1a2a4a; }
          .sum-unit { font-size:11px; color:#6a90a8; margin-top:2px; }
          .ftr { border-top:2px solid #1a2a4a; padding-top:14px; text-align:center; }
          .ftr-title { font-size:13px; font-weight:700; color:#1a2a4a; margin-bottom:8px; }
          .ftr-links { display:flex; justify-content:center; gap:32px; font-size:12px; color:#4a6a7a; }
          .empty { text-align:center; padding:40px; color:#94b4c1; font-size:16px; }
          @media print { body { padding:20px; } @page { margin:1cm; } }

          .icon {
            width: 16px;
            height: 16px;
            margin-left: 6px;
            vertical-align: middle;
          }

          .icon-lg {
            width: 28px;
            height: 28px;
          }
`;

const ReportModal: React.FC<ReportModalProps> = ({ tickets, username, onClose }) => {
  const now          = new Date();
  const [selMonth, setSelMonth] = useState(now.getMonth());
  const [selYear,  setSelYear]  = useState(now.getFullYear());

  const filtered = tickets.filter(t => {
    if (!t.date) return false;
    const d = new Date(t.date);
    return d.getFullYear() === selYear && d.getMonth() === selMonth;
  });

  const total   = filtered.reduce((s, t) => s + (Number(t.price) || 0), 0);
  const avg     = filtered.length ? Math.round(total / filtered.length) : 0;
  const rptDate = now.toLocaleDateString("ar-SA", { year:"numeric", month:"long", day:"numeric" });
  const years   = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i);

  const handlePrint = () => {
    const rows = filtered.map((t, i) =>
      `<tr>
        <td>${t.passengerName || ""}</td>
        <td>${t.trainNumber   || ""}</td>
        <td>${t.from          || ""}</td>
        <td>${t.to            || ""}</td>
        <td>${t.date          || ""}</td>
        <td>${t.price         || "—"}</td>
      </tr>`
    ).join("");

    const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8"/>
  <title>تقرير التذاكر المحجوزة</title>
  <style>${PRINT_CSS}</style>
</head>
<body>
  <div class="hdr">
    <img src="${LOGO_SRC}" alt="Rihal" class="logo"/>
    <div class="title-block">
      <div class="rpt-title">تقرير التذاكر المحجوزة</div>
      <div class="rpt-sub">تقرير شهري شامل لجميع التذاكر المحجوزة</div>
    </div>
  </div>
  <hr/>
  <div class="meta-row">
    <div class="meta-cell">
      <span class="meta-lbl">
        <img src="https://i.postimg.cc/2yrgBvDN/calendar.png" class="icon"/>
       الشهر
      </span>
      ${MONTHS[selMonth]} ${selYear}
    </div>
    <div class="meta-cell">
      <span class="meta-lbl">
        <img src="https://i.postimg.cc/2yrgBvDN/calendar.png" class="icon"/>
       تاريخ التقرير
      </span>
     ${rptDate}
    </div>
    <div class="meta-cell">
      <span class="meta-lbl">
        <img src="https://i.postimg.cc/MpvNRqhf/user.png" class="icon"/>
       إعداد 
      </span>
      ${username}
    </div>
    <div class="meta-cell">
      <span class="meta-lbl">
        <img src="https://i.postimg.cc/PxkRBZNw/ticket.png" class="icon"/>
       عدد التذاكر
      </span>
      ${filtered.length}
    </div>
  </div>
  ${filtered.length > 0 ? `
  <table>
    <thead>
      <tr>
        <th>اسم الراكب</th><th>القطار</th><th>من</th><th>إلى</th><th>تاريخ الحجز</th><th>السعر (ريال)</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="note">جميع المبالغ بالريال السعودي</div>
  <div class="sum-row">
    <div class="sum-cell">
       <div class="sum-icon">
        <img src="https://i.postimg.cc/gk569TJV/output-onlinepngtools-(1).png" class="icon-lg"/>
    </div>
      <div class="sum-lbl">عدد التذاكر</div>
      <div class="sum-val">${filtered.length}</div>
      <div class="sum-unit">تذكرة</div>
    </div>
    <div class="sum-cell">
      <div class="sum-icon">
        <img src="https://i.postimg.cc/d092VT4R/output-onlinepngtools-(1).png" class="icon-lg"/>
    </div>
      <div class="sum-lbl">إجمالي المبلغ</div>
      <div class="sum-val">${total}</div>
      <div class="sum-unit">ريال سعودي</div>
    </div>
    <div class="sum-cell">
      <div class="sum-icon">
        <img src="https://i.postimg.cc/tgcQqWKx/IMG-5982.png" class="icon-lg"/>
    </div>
      <div class="sum-lbl">متوسط سعر التذكرة</div>
      <div class="sum-val">${avg}</div>
      <div class="sum-unit">ريال سعودي</div>
    </div>
  </div>` : `<div class="empty">لا توجد تذاكر في هذا الشهر</div>`}
  <div class="ftr">
    <div class="ftr-title">شكراً لكم لاستخدام نظام رحال لحجز التذاكر</div>
    <div class="ftr-links">
      <span>🌐 www.rihal.com</span>
      <span>✉️ info@rihal.com</span>
      <span>📞 123456789</span>
    </div>
  </div>
</body>
</html>`;

    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.onload = () => { win.print(); };
  };

  const inp: React.CSSProperties = {
    width:"100%", padding:"11px 14px", borderRadius:"10px",
    background:"rgba(255,255,255,0.06)", border:"1px solid rgba(148,180,193,0.2)",
    color:"#e0ecf5", fontSize:"14px", outline:"none",
  };
  const lbl: React.CSSProperties = {
    fontSize:"12px", color:"#94b4c1", display:"block", marginBottom:"5px", fontWeight:"500",
  };

  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.75)",
      backdropFilter:"blur(8px)", display:"flex",
      alignItems:"center", justifyContent:"center", zIndex:2000,
    }}>
      <div style={{
        background:"linear-gradient(145deg,#0d1f3c,#0f2744)",
        border:"1px solid rgba(148,180,193,0.2)", borderRadius:"20px",
        padding:"32px", width:"480px", maxWidth:"95vw",
        boxShadow:"0 25px 60px rgba(0,0,0,0.5)",
      }}>
        {/* ----------------- Header ----------------- */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px"}}>
          <div>
            <h2 style={{margin:0, fontSize:"18px", fontWeight:"700", color:"#fff"}}>🖨️ طباعة تقرير</h2>
            <p style={{margin:"4px 0 0", color:"#6a90a8", fontSize:"13px"}}>اختر الشهر والسنة</p>
          </div>
          <button onClick={onClose} style={{
            background:"rgba(255,255,255,0.08)", border:"none", borderRadius:"8px",
            width:"36px", height:"36px", color:"#94b4c1", cursor:"pointer", fontSize:"16px",
          }}>✕</button>
        </div>

        {/* ----------------- Selectors ----------------- */}
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px", marginBottom:"20px"}}>
          <div>
            <label style={lbl}>الشهر</label>
            <select value={selMonth} onChange={e => setSelMonth(Number(e.target.value))} style={inp}>
              {MONTHS.map((m, i) => (
                <option key={i} value={i} style={{background:"#0d1f3c"}}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={lbl}>السنة</label>
            <select value={selYear} onChange={e => setSelYear(Number(e.target.value))} style={inp}>
              {years.map(y => (
                <option key={y} value={y} style={{background:"#0d1f3c"}}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ----------------- Preview ----------------- */}
        <div style={{
          background:"rgba(29,143,196,0.08)", border:"1px solid rgba(29,143,196,0.2)",
          borderRadius:"10px", padding:"14px 18px", marginBottom:"20px",
          display:"flex", justifyContent:"space-between", alignItems:"center",
        }}>
          <span style={{color:"#94b4c1", fontSize:"13px"}}>{MONTHS[selMonth]} {selYear}</span>
          <span style={{color:"#5ac8f5", fontWeight:"700", fontSize:"14px"}}>
            {filtered.length} تذكرة &nbsp;·&nbsp; {total} ريال
          </span>
        </div>

        {/* ----------------- Print button ----------------- */}
        <button
          onClick={handlePrint}
          disabled={filtered.length === 0}
          style={{
            width:"100%",
            background: filtered.length === 0
              ? "rgba(29,143,196,0.25)"
              : "linear-gradient(135deg,#1a5f8a,#1d8fc4)",
            border:"none", borderRadius:"12px", padding:"13px",
            color:"#fff", fontWeight:"700", fontSize:"15px",
            cursor: filtered.length === 0 ? "not-allowed" : "pointer",
            boxShadow: filtered.length === 0 ? "none" : "0 6px 20px rgba(29,143,196,0.4)",
            display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
            marginBottom: filtered.length === 0 ? "10px" : "0",
          }}
        >
          🖨️ {filtered.length === 0 ? "لا توجد تذاكر في هذا الشهر" : "طباعة التقرير PDF"}
        </button>
        {filtered.length === 0 && (
          <p style={{textAlign:"center", color:"#4a6a7a", fontSize:"12px", margin:0}}>
            لا توجد تذاكر مسجلة لشهر {MONTHS[selMonth]} {selYear}
          </p>
        )}
      </div>
    </div>
  );
};

export default ReportModal;