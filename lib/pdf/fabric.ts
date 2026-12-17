// 2026-12-17 PDF 천 사진: 흰 천 음영 지도(public/pdf, tools/fabric_assets.py)에 팔레트 색을 곱한다.
// 브라우저 canvas 로 만들어 data URL 을 react-pdf <Image> 에 넘긴다. 같은 계산의 파이썬판은 fabric_assets.py --tint.

export interface FabricImages {
  drape: string[];                  // 주름 천: [0] 표지, [1] 메이크업 장 여는 띠
  chip: Record<string, string>;      // hex(소문자) → 견본 한 장(주름 없음, 배경 투명)
}

export const fabricKey = (hex: string) => hex.trim().toLowerCase();

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function tint(img: HTMLImageElement, hex: string, type: 'image/jpeg' | 'image/png'): string {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0);
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = 'destination-in';   // 견본 바깥(투명)은 다시 비운다
  ctx.drawImage(img, 0, 0);
  return c.toDataURL(type, 0.86);
}

export async function buildFabric(drapeHexes: string[], chipHexes: string[]): Promise<FabricImages> {
  const [drape, chip] = await Promise.all([load('/pdf/fabric-drape.jpg'), load('/pdf/fabric-chip.png')]);
  const out: FabricImages = { drape: drapeHexes.map((h) => tint(drape, h, 'image/jpeg')), chip: {} };
  for (const h of Array.from(new Set(chipHexes.map(fabricKey)))) out.chip[h] = tint(chip, h, 'image/png');
  return out;
}
