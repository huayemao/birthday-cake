export interface PetCropOptions {
  /** Zoom factor, 1.0 = cover the square frame tightly, up to 2.5 */
  zoom: number;
  /** Horizontal pan offset normalized in [-1, 1] */
  offsetX: number;
  /** Vertical pan offset normalized in [-1, 1] */
  offsetY: number;
  /** Output square size in pixels (kept compact for URL sharing) */
  outputSize?: number;
  /** JPEG compression quality in (0, 1] */
  quality?: number;
}

/**
 * Loads an image DataURL/URL into an HTMLImageElement in the browser.
 */
export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to decode pet image"));
    img.src = src;
  });
}

/**
 * Renders a square center-cropped & zoomed portrait DataURL from an image.
 * Keeps output compact (~15-25KB) so it embeds reliably in share links
 * and maps 1:1 without distortion onto the 3D cake portrait frame.
 */
export async function renderCroppedPetPortrait(
  sourceUrl: string,
  options: PetCropOptions
): Promise<string> {
  const img = await loadImageElement(sourceUrl);
  const size = options.outputSize ?? 360;
  const quality = options.quality ?? 0.82;
  const zoom = Math.max(1, Math.min(2.5, options.zoom || 1));

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas context unavailable");
  }

  // Clean warm cream background in case of transparent PNGs
  ctx.fillStyle = "#fbf4ee";
  ctx.fillRect(0, 0, size, size);

  const naturalW = Math.max(1, img.naturalWidth || img.width);
  const naturalH = Math.max(1, img.naturalHeight || img.height);
  const baseScale = Math.max(size / naturalW, size / naturalH);
  const scale = baseScale * zoom;

  const drawW = naturalW * scale;
  const drawH = naturalH * scale;
  const maxPanX = Math.max(0, (drawW - size) / 2);
  const maxPanY = Math.max(0, (drawH - size) / 2);

  const clampedX = Math.max(-1, Math.min(1, options.offsetX || 0));
  const clampedY = Math.max(-1, Math.min(1, options.offsetY || 0));

  const dx = (size - drawW) / 2 - clampedX * maxPanX;
  const dy = (size - drawH) / 2 - clampedY * maxPanY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, dx, dy, drawW, drawH);

  // Subtle soft vignette border for a polished framed portrait look
  const borderGrad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.42,
    size / 2,
    size / 2,
    size * 0.72
  );
  borderGrad.addColorStop(0, "rgba(0,0,0,0)");
  borderGrad.addColorStop(1, "rgba(24,18,16,0.14)");
  ctx.fillStyle = borderGrad;
  ctx.fillRect(0, 0, size, size);

  return canvas.toDataURL("image/jpeg", quality);
}

/**
 * Reads a File object into a DataURL string.
 */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Unexpected FileReader result"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
