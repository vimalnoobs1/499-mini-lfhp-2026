import { useEffect, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';
import {
  COMPANY_NAME,
  LOGO_URL,
  MAX_TOTAL_XP,
  PROGRAM_TITLE,
} from '../../data/curriculum';
import type { StudentProgress } from '../../types/lab';

interface CertificateModalProps {
  progress: StudentProgress;
  onClose: () => void;
}

const CERT_WIDTH = 1200;
const CERT_HEIGHT = 850;

function loadImageWithCors(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function loadLogoWithFallback(): Promise<HTMLImageElement | null> {
  const primary = await loadImageWithCors(LOGO_URL);
  if (primary) return primary;
  const localFallback = await loadImageWithCors('/logo.png');
  return localFallback;
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  letterSpacing: number
) {
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) +
    Math.max(0, chars.length - 1) * letterSpacing;

  let cursorX = centerX - totalWidth / 2;
  ctx.textAlign = 'left';
  chars.forEach((char, idx) => {
    ctx.fillText(char, cursorX, y);
    cursorX += widths[idx] + letterSpacing;
  });
  ctx.textAlign = 'center';
}

function drawSubtleCircuitHexTexture(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.055)';
  ctx.fillStyle = 'rgba(212, 175, 55, 0.065)';
  ctx.lineWidth = 1;

  // Subtle geometric hex lattice across background
  const hexRadius = 46;
  const dx = hexRadius * 1.75;
  const dy = hexRadius * 1.5;

  for (let row = -1; row <= Math.ceil(CERT_HEIGHT / dy) + 1; row++) {
    for (let col = -1; col <= Math.ceil(CERT_WIDTH / dx) + 1; col++) {
      const cx = col * dx + (row % 2 === 0 ? 0 : dx / 2);
      const cy = row * dy;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i + Math.PI / 6;
        const px = cx + hexRadius * Math.cos(angle);
        const py = cy + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      if ((row + col) % 4 === 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Subtle circuit trace accents along left & right edges
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.09)';
  ctx.lineWidth = 1.25;
  const traces = [
    [
      [75, 190],
      [140, 190],
      [165, 215],
      [220, 215],
    ],
    [
      [75, 650],
      [135, 650],
      [160, 625],
      [215, 625],
    ],
    [
      [CERT_WIDTH - 75, 190],
      [CERT_WIDTH - 140, 190],
      [CERT_WIDTH - 165, 215],
      [CERT_WIDTH - 220, 215],
    ],
    [
      [CERT_WIDTH - 75, 650],
      [CERT_WIDTH - 135, 650],
      [CERT_WIDTH - 160, 625],
      [CERT_WIDTH - 215, 625],
    ],
  ];

  for (const path of traces) {
    ctx.beginPath();
    path.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    const [endX, endY] = path[path.length - 1];
    ctx.beginPath();
    ctx.arc(endX, endY, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerAccents(ctx: CanvasRenderingContext2D) {
  const pad = 34;
  const arm = 36;
  const corners: Array<[number, number, number, number]> = [
    [pad, pad, 1, 1],
    [CERT_WIDTH - pad, pad, -1, 1],
    [pad, CERT_HEIGHT - pad, 1, -1],
    [CERT_WIDTH - pad, CERT_HEIGHT - pad, -1, -1],
  ];

  ctx.save();
  for (const [x, y, sx, sy] of corners) {
    // Outer gold corner bracket
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + sx * arm, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * arm);
    ctx.stroke();

    // Inner emerald diamond accent
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(x + sx * 12, y + sy * 6);
    ctx.lineTo(x + sx * 18, y + sy * 12);
    ctx.lineTo(x + sx * 12, y + sy * 18);
    ctx.lineTo(x + sx * 6, y + sy * 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawCircularLogo(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  centerX: number,
  centerY: number,
  radius: number
) {
  ctx.save();

  // Soft outer halo glow
  const glow = ctx.createRadialGradient(
    centerX,
    centerY,
    radius * 0.7,
    centerX,
    centerY,
    radius + 26
  );
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
  glow.addColorStop(0.6, 'rgba(16, 185, 129, 0.12)');
  glow.addColorStop(1, 'rgba(9, 13, 22, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 26, 0, Math.PI * 2);
  ctx.fill();

  // Circular clip mask so square edges are completely hidden
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

  if (logoImg) {
    // Cover-crop square/rectangular image neatly inside circle
    const scale = Math.max(
      (radius * 2) / logoImg.naturalWidth,
      (radius * 2) / logoImg.naturalHeight
    );
    const drawW = logoImg.naturalWidth * scale;
    const drawH = logoImg.naturalHeight * scale;
    ctx.drawImage(
      logoImg,
      centerX - drawW / 2,
      centerY - drawH / 2,
      drawW,
      drawH
    );
  } else {
    // Clean circular monogram fallback if both remote & local images fail
    ctx.fillStyle = '#111827';
    ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
    ctx.fillStyle = '#d4af37';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('EV', centerX, centerY - 6);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 10px Inter, Arial, sans-serif';
    ctx.fillText('CYBER ACADEMY', centerX, centerY + 20);
  }
  ctx.restore();

  // Metallic gold outer ring
  const goldRing = ctx.createLinearGradient(
    centerX - radius,
    centerY - radius,
    centerX + radius,
    centerY + radius
  );
  goldRing.addColorStop(0, '#f3e5ab');
  goldRing.addColorStop(0.5, '#d4af37');
  goldRing.addColorStop(1, '#9b7b1f');

  ctx.strokeStyle = goldRing;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 3, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp inner emerald ring
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function wrapCenteredLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderExecutiveCertificate(
  canvas: HTMLCanvasElement,
  logoImg: HTMLImageElement | null,
  studentName: string,
  completionDate: string,
  totalScore: number
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;
  const centerX = CERT_WIDTH / 2;

  // Deep midnight-navy/charcoal gradient background (#090d16 to #111827)
  const bg = ctx.createLinearGradient(0, 0, CERT_WIDTH, CERT_HEIGHT);
  bg.addColorStop(0, '#090d16');
  bg.addColorStop(0.5, '#0d1322');
  bg.addColorStop(1, '#111827');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Subtle ambient center highlight
  const spotlight = ctx.createRadialGradient(
    centerX,
    340,
    40,
    centerX,
    380,
    560
  );
  spotlight.addColorStop(0, 'rgba(16, 185, 129, 0.08)');
  spotlight.addColorStop(0.6, 'rgba(212, 175, 55, 0.04)');
  spotlight.addColorStop(1, 'rgba(9, 13, 22, 0)');
  ctx.fillStyle = spotlight;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Low-opacity circuit/hex grid texture
  drawSubtleCircuitHexTexture(ctx);

  // Double-layered gold (#d4af37) and emerald (#10b981) geometric border frame
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, CERT_WIDTH - 56, CERT_HEIGHT - 56);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.75)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, CERT_WIDTH - 84, CERT_HEIGHT - 84);

  drawCornerAccents(ctx);

  // 1. Circular Official Logo at top center
  drawCircularLogo(ctx, logoImg, centerX, 136, 52);

  // 2. Organization Header: EV CYBER ACADEMY PRIVATE LIMITED
  const goldTextGrad = ctx.createLinearGradient(centerX - 320, 0, centerX + 320, 0);
  goldTextGrad.addColorStop(0, '#f8fafc');
  goldTextGrad.addColorStop(0.5, '#f3e5ab');
  goldTextGrad.addColorStop(1, '#f8fafc');

  ctx.fillStyle = goldTextGrad;
  ctx.font = 'bold 26px Inter, "Segoe UI", Arial, sans-serif';
  drawSpacedText(ctx, COMPANY_NAME, centerX, 236, 4.5);

  // Crisp gold/emerald horizontal rule
  const ruleGrad = ctx.createLinearGradient(centerX - 250, 0, centerX + 250, 0);
  ruleGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
  ruleGrad.addColorStop(0.25, '#10b981');
  ruleGrad.addColorStop(0.5, '#d4af37');
  ruleGrad.addColorStop(0.75, '#10b981');
  ruleGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.strokeStyle = ruleGrad;
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.moveTo(centerX - 250, 258);
  ctx.lineTo(centerX + 250, 258);
  ctx.stroke();

  // 3. Title: CERTIFICATE OF COMPLETION
  ctx.textAlign = 'center';
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 32px Inter, "Segoe UI", Arial, sans-serif';
  drawSpacedText(ctx, 'CERTIFICATE OF COMPLETION', centerX, 316, 5);

  // 4. Body Copy
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'italic 20px Georgia, "Times New Roman", serif';
  ctx.fillText('This is to certify that', centerX, 382);

  // Student Full Name in bold gold/white serif display font
  const nameGrad = ctx.createLinearGradient(centerX - 260, 410, centerX + 260, 465);
  nameGrad.addColorStop(0, '#ffffff');
  nameGrad.addColorStop(0.5, '#f3d778');
  nameGrad.addColorStop(1, '#ffffff');
  ctx.fillStyle = nameGrad;
  ctx.font = 'bold 54px Georgia, "Times New Roman", serif';
  ctx.fillText(studentName, centerX, 456);

  // Gold underline beneath student name
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(centerX - 280, 480);
  ctx.lineTo(centerX + 280, 480);
  ctx.stroke();

  // Certification statement
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '400 20px Inter, "Segoe UI", Arial, sans-serif';
  const bodyStatement =
    'has successfully completed all 7 days of practical cybersecurity labs and the controlled EV Bank security assessment under the';
  const lines = wrapCenteredLines(ctx, bodyStatement, 860);
  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, 532 + idx * 32);
  });

  // Program Title
  ctx.fillStyle = '#d4af37';
  ctx.font = 'bold 28px Inter, "Segoe UI", Arial, sans-serif';
  ctx.fillText(PROGRAM_TITLE, centerX, 628);

  // 5. Clean Bottom Metadata Pill/Bar (ONLY Completion Date & Final Lab Score)
  const pillW = 680;
  const pillH = 56;
  const pillX = centerX - pillW / 2;
  const pillY = 696;

  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 28);
  ctx.fill();
  ctx.stroke();

  // Vertical divider inside pill
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
  ctx.beginPath();
  ctx.moveTo(centerX, pillY + 14);
  ctx.lineTo(centerX, pillY + pillH - 14);
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.font = '600 18px Inter, "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText(`Completion Date: ${completionDate}`, centerX - pillW / 4, pillY + pillH / 2);

  ctx.fillStyle = '#10b981';
  ctx.fillText(`Score: ${totalScore} / ${MAX_TOTAL_XP} XP`, centerX + pillW / 4, pillY + pillH / 2);
  ctx.restore();
}

export function CertificateModal({ progress, onClose }: CertificateModalProps) {
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState('');

  const completionDate =
    progress.completionDates[7] ??
    new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  useEffect(() => {
    let active = true;
    const draw = async () => {
      const canvas = previewCanvasRef.current;
      if (!canvas) return;
      const logoImg = await loadLogoWithFallback();
      if (!active) return;
      renderExecutiveCertificate(
        canvas,
        logoImg,
        progress.studentName,
        completionDate,
        progress.totalScore
      );
    };
    draw();
    return () => {
      active = false;
    };
  }, [progress.studentName, progress.totalScore, completionDate]);

  const handleDownloadPng = async () => {
    setDownloading(true);
    setDownloadNote('');
    try {
      const canvas = previewCanvasRef.current ?? document.createElement('canvas');
      let dataUrl = '';

      try {
        dataUrl = canvas.toDataURL('image/png');
      } catch {
        // Fallback if remote image tainted the canvas
        renderExecutiveCertificate(
          canvas,
          null,
          progress.studentName,
          completionDate,
          progress.totalScore
        );
        dataUrl = canvas.toDataURL('image/png');
        setDownloadNote(
          'External logo CORS restriction irunthathala clean EV Cyber Academy crest-oda PNG export panniyachu.'
        );
      }

      const safeName = progress.studentName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const anchor = document.createElement('a');
      anchor.href = dataUrl;
      anchor.download = `ev-cyber-academy-certificate-${safeName || 'analyst'}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-5">
      <div className="w-full max-w-4xl max-h-[94vh] flex flex-col rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Modal Header (Thanglish UI) */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {COMPANY_NAME}
            </p>
            <h2 className="text-base font-bold text-white">
              Semma! Unnoda Executive Certificate Ready
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
            aria-label="Certificate close pannu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live 1200x850 Canvas Preview (Matches exact PNG download) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 bg-slate-950/85 flex flex-col items-center justify-center">
          <div className="w-full max-w-[820px] rounded-xl overflow-hidden shadow-2xl border border-amber-500/30 bg-[#090d16]">
            <canvas
              ref={previewCanvasRef}
              width={CERT_WIDTH}
              height={CERT_HEIGHT}
              className="w-full h-auto block"
            />
          </div>

          {downloadNote && (
            <p className="mt-3 text-center text-xs text-amber-300">
              {downloadNote}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 px-5 py-3.5 bg-slate-900 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            Close Pannu
          </button>
          <button
            type="button"
            disabled={downloading}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-5 py-2 text-xs transition cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'PNG Ready Aaguthu...' : 'Certificate Download Pannu (PNG)'}
          </button>
        </div>
      </div>
    </div>
  );
}
