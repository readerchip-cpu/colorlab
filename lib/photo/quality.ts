'use client';

/**
 * 촬영 보정(필수 7번) — 전부 브라우저 안에서 계산한다. 사진은 이 단계에서 어디에도 보내지 않는다.
 *  1) 크기 줄이기: 긴 변 1280px JPEG (Vercel 요청 본문 4.5MB 한도 + AI 입력에 충분)
 *  2) 얼굴 찾기: MediaPipe 얼굴 감지(모델·wasm 은 /public/mediapipe 에서 직접 서빙, 외부 CDN 안 씀)
 *  3) 얼굴 영역 픽셀로 조명 점검: 너무 어두움/밝음, 좌우 밝기 차, 색 쏠림
 * 얼굴 없음·여러 명·너무 작음은 그 사진을 막고(block), 조명 문제는 경고(warn)만 한다.
 */

export interface FaceBox { x: number; y: number; w: number; h: number } // 0~1 비율

export interface PhotoIssue {
  code: 'no_face' | 'multiple_faces' | 'face_too_small' | 'too_dark' | 'too_bright' | 'uneven_light' | 'warm_cast' | 'cool_cast' | 'green_cast';
  level: 'block' | 'warn';
  message: string;
}

export interface CheckedPhoto {
  blob: Blob;          // 줄인 JPEG — 서버로 보내는 것
  url: string;         // 미리보기용 object URL
  width: number;
  height: number;
  face: FaceBox | null;
  issues: PhotoIssue[];
  faceCheckRan: boolean; // 감지기를 못 불러왔으면 false (그때는 얼굴 검사 없이 통과)
}

const MAX_SIDE = 1280;
const JPEG_QUALITY = 0.88;

const MESSAGES: Record<PhotoIssue['code'], string> = {
  no_face: 'We couldn\'t find your face clearly. Face the camera, remove anything covering it, and move close so your face fills much of the frame.',
  multiple_faces: 'More than one face is in this photo. Use a photo of just you.',
  face_too_small: 'Your face is too small in this photo. Move closer so your face fills more of the frame.',
  too_dark: 'Your face is too dark. Face a window or a bright light.',
  too_bright: 'Your face is overexposed (washed out). Step back from direct light or turn off the flash.',
  uneven_light: 'One side of your face is much darker. Face the light straight on.',
  warm_cast: 'The light looks very yellow/orange (indoor bulb?). Daylight from a window is more accurate.',
  cool_cast: 'The light looks very blue. Try softer daylight, not shade or a screen glow.',
  green_cast: 'The light has a green tint (fluorescent?). Daylight from a window is more accurate.',
};

function issue(code: PhotoIssue['code'], level: PhotoIssue['level']): PhotoIssue {
  return { code, level, message: MESSAGES[code] };
}

/* ── 얼굴 감지기 (한 번만 불러온다) ── */
type Detector = { detect: (img: HTMLCanvasElement) => { detections: Array<{ boundingBox?: { originX: number; originY: number; width: number; height: number }; categories?: Array<{ score: number }> }> } };
let detectorPromise: Promise<Detector | null> | null = null;

export function preloadFaceDetector(): Promise<Detector | null> {
  if (!detectorPromise) {
    detectorPromise = (async () => {
      try {
        const { FilesetResolver, FaceDetector } = await import('@mediapipe/tasks-vision');
        const fileset = await FilesetResolver.forVisionTasks('/mediapipe');
        const det = await FaceDetector.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: '/mediapipe/blaze_face_short_range.tflite', delegate: 'CPU' },
          runningMode: 'IMAGE',
          minDetectionConfidence: 0.5,
        });
        return det as unknown as Detector;
      } catch (err) {
        console.warn('[photo] face detector unavailable, skipping face checks', err);
        return null;
      }
    })();
  }
  return detectorPromise;
}

async function decode(file: File): Promise<HTMLCanvasElement> {
  // createImageBitmap 은 EXIF 회전을 반영한다(기본값 from-image)
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('canvas unavailable');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

function toJpeg(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('encode failed'))), 'image/jpeg', JPEG_QUALITY),
  );
}

const luma = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** 얼굴 상자 안쪽(머리카락·배경을 덜 타도록 가운데 70%) 픽셀로 조명을 본다. 얼굴이 없으면 가운데 영역. */
function lightingIssues(canvas: HTMLCanvasElement, face: FaceBox | null): PhotoIssue[] {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const box = face ?? { x: 0.3, y: 0.25, w: 0.4, h: 0.45 };
  const inset = 0.15;
  const x0 = Math.max(0, Math.floor((box.x + box.w * inset) * canvas.width));
  const y0 = Math.max(0, Math.floor((box.y + box.h * inset) * canvas.height));
  const x1 = Math.min(canvas.width, Math.ceil((box.x + box.w * (1 - inset)) * canvas.width));
  const y1 = Math.min(canvas.height, Math.ceil((box.y + box.h * (1 - inset)) * canvas.height));
  const w = x1 - x0, h = y1 - y0;
  if (w < 8 || h < 8) return [];

  const { data } = ctx.getImageData(x0, y0, w, h);
  let sumL = 0, sumR = 0, sumG = 0, sumB = 0, clipped = 0, n = 0;
  let leftL = 0, leftN = 0, rightL = 0, rightN = 0;
  const mid = w / 2;
  for (let yy = 0; yy < h; yy += 2) {
    for (let xx = 0; xx < w; xx += 2) {
      const i = (yy * w + xx) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const l = luma(r, g, b);
      sumL += l; sumR += r; sumG += g; sumB += b; n++;
      if (r >= 250 && g >= 250 && b >= 250) clipped++;
      // 좌우 비교는 볼 높이(눈 아래~입 위)만, 코 주변 띠와 바깥 머리카락 쪽은 뺀다
      const cheekRow = yy > h * 0.35 && yy < h * 0.75;
      if (cheekRow && xx > w * 0.08 && xx < mid * 0.8) { leftL += l; leftN++; }
      else if (cheekRow && xx > mid * 1.2 && xx < w * 0.92) { rightL += l; rightN++; }
    }
  }
  if (!n) return [];
  const meanL = sumL / n;
  const out: PhotoIssue[] = [];

  if (meanL < 70) out.push(issue('too_dark', 'warn'));
  else if (meanL > 215 || clipped / n > 0.12) out.push(issue('too_bright', 'warn'));

  if (leftN && rightN) {
    const l = leftL / leftN, r = rightL / rightN;
    if (Math.abs(l - r) / Math.max(l, r, 1) > 0.28) out.push(issue('uneven_light', 'warn'));
  }

  // 색 쏠림: 피부는 원래 R > G > B 이므로, 피부 평균에서 기대 범위를 크게 벗어날 때만 경고
  const R = sumR / n, G = sumG / n, B = sumB / n;
  const rb = (R - B) / Math.max(meanL, 1);   // 일반 피부 대략 0.2~0.55
  const gExcess = (G - (R + B) / 2) / Math.max(meanL, 1);
  if (rb > 0.75) out.push(issue('warm_cast', 'warn'));
  else if (rb < 0.05) out.push(issue('cool_cast', 'warn'));
  else if (gExcess > 0.08) out.push(issue('green_cast', 'warn'));

  return out;
}

export async function checkPhoto(file: File): Promise<CheckedPhoto> {
  const canvas = await decode(file);
  const detector = await preloadFaceDetector();
  const issues: PhotoIssue[] = [];
  let face: FaceBox | null = null;
  let faceCheckRan = false;

  if (detector) {
    try {
      const res = detector.detect(canvas);
      faceCheckRan = true;
      const faces = res.detections
        .filter(d => d.boundingBox && (d.categories?.[0]?.score ?? 1) >= 0.5)
        .map(d => d.boundingBox!)
        .sort((a, b) => b.width * b.height - a.width * a.height);
      if (faces.length === 0) {
        issues.push(issue('no_face', 'block'));
      } else {
        // 뒤쪽 사람이 작게 잡힌 경우는 무시: 가장 큰 얼굴의 절반 이상 크기인 얼굴만 센다
        const main = faces[0];
        const others = faces.slice(1).filter(f => f.width * f.height > main.width * main.height * 0.5);
        if (others.length) issues.push(issue('multiple_faces', 'block'));
        face = {
          x: main.originX / canvas.width,
          y: main.originY / canvas.height,
          w: main.width / canvas.width,
          h: main.height / canvas.height,
        };
        // 셀카는 보통 얼굴 폭이 사진 폭의 30~60%. 전신·반신 사진은 10% 안팎
        if (face.w < 0.2 && face.h < 0.2) issues.push(issue('face_too_small', 'block'));
      }
    } catch (err) {
      console.warn('[photo] face detection failed', err);
    }
  }

  // 감지기가 돌았는데 얼굴이 없으면 조명은 배경을 재게 되므로 건너뛴다
  if (face || !faceCheckRan) issues.push(...lightingIssues(canvas, face));

  const blob = await toJpeg(canvas);
  return {
    blob,
    url: URL.createObjectURL(blob),
    width: canvas.width,
    height: canvas.height,
    face,
    issues,
    faceCheckRan,
  };
}

/* ── 비교 화면용: 사진을 이 기기(IndexedDB)에만 보관 ── */
const DB_NAME = 'colorlab';
const STORE = 'photos';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export interface LocalPhoto { blob: Blob; face: FaceBox | null }

export async function saveLocalPhoto(sessionId: string, photo: LocalPhoto): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(photo, sessionId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (err) {
    console.warn('[photo] could not keep local copy', err);
  }
}

export async function loadLocalPhoto(sessionId: string): Promise<LocalPhoto | null> {
  try {
    const db = await openDb();
    const value = await new Promise<LocalPhoto | null>((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(sessionId);
      req.onsuccess = () => resolve((req.result as LocalPhoto) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return value;
  } catch {
    return null;
  }
}

export async function deleteLocalPhoto(sessionId: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(sessionId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch { /* 없으면 그만 */ }
}

/** 비교 화면에서 고른 사진(서버로 안 보냄)의 얼굴 위치만 찾는다 */
export async function findFaceLocally(file: File): Promise<LocalPhoto> {
  const checked = await checkPhoto(file);
  URL.revokeObjectURL(checked.url);
  return { blob: checked.blob, face: checked.face };
}
