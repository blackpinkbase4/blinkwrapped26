import { toPng } from 'html-to-image';

/**
 * Exports any DOM element (a story slide or the final share card) to a high-res PNG.
 * Uses Blob + ObjectURL (and Web Share API fallback on iOS/mobile when needed)
 * so saving works reliably across iOS, Android, and desktop browsers.
 */
export async function exportElementToPng(element, filename) {
  if (!element) throw new Error('No element to export');

  const baseFilter = (node) => !(node?.dataset && node.dataset.noExport === 'true');
  let dataUrl;

  try {
    dataUrl = await toPng(element, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: '#050507',
      filter: baseFilter,
    });
  } catch {
    dataUrl = await toPng(element, {
      pixelRatio: 2,
      backgroundColor: '#050507',
      filter: (node) => {
        if (!baseFilter(node)) return false;
        if (node?.tagName === 'IMG' && node.src && node.src.startsWith('http')) {
          return false;
        }
        return true;
      },
    });
  }

  const res = await fetch(dataUrl);
  const blob = await res.blob();

  // On mobile devices (especially iOS Safari / in-app browsers) that support file sharing,
  // offer native Share Sheet -> Save Image if standard download attribute is ignored.
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const file = new File([blob], filename, { type: 'image/png' });

  if (isMobile && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: 'BLINK WRAPPED 2026',
      });
      return;
    } catch (err) {
      // If user cancelled share sheet, don't force a second download;
      // otherwise fall through to standard Blob download.
      if (err && err.name === 'AbortError') return;
    }
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = blobUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}
