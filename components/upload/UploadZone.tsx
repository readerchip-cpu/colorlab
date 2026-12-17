'use client';

import {
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
} from 'react';
import { useRouter } from 'next/navigation';
import { AnalysisProgress } from '@/components/loading/AnalysisProgress';
import ReviewSlider from '@/components/loading/ReviewSlider';
import {
  checkPhoto,
  preloadFaceDetector,
  saveLocalPhoto,
  type CheckedPhoto,
} from '@/lib/photo/quality';

interface Props {
  sessionId: string;
  /** 확신도 낮음 → 무료 재촬영 1회 */
  retake?: boolean;
  defaultName?: string;
}

const MAX_BYTES = 20 * 1024 * 1024; // 원본 한도(브라우저에서 1280px 로 줄여서 보낸다)
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'] as const;
const MAX_PHOTOS = 3;

export default function UploadZone({ sessionId, retake = false, defaultName = '' }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [photos, setPhotos] = useState<CheckedPhoto[]>([]);
  const [checking, setChecking] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [freeConcern, setFreeConcern] = useState('');
  const [customerName, setCustomerName] = useState(defaultName);
  const [photoConsent, setPhotoConsent] = useState(false);

  // 얼굴 감지 모델을 미리 불러 둔다(사진을 고르기 전에)
  useEffect(() => { void preloadFaceDetector(); }, []);

  // 미리보기 URL 정리
  useEffect(() => () => photos.forEach(p => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  // 분석 중 페이지 이탈 경고
  useEffect(() => {
    if (!isAnalyzing) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'Your analysis is still running. If you close this page, you may lose your result.';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isAnalyzing]);

  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!(ALLOWED as readonly string[]).includes(f.type)) { setFileError('Please upload a JPG, PNG or WebP image.'); return; }
    if (f.size > MAX_BYTES) { setFileError('The file must be 20MB or smaller.'); return; }
    if (photos.length >= MAX_PHOTOS) return;
    setFileError(null);
    setChecking(true);
    try {
      const checked = await checkPhoto(f);
      setPhotos(prev => [...prev, checked].slice(0, MAX_PHOTOS));
    } catch {
      setFileError('We couldn\'t read that image. Please try another photo.');
    } finally {
      setChecking(false);
    }
  };

  const removePhoto = (i: number) => {
    setPhotos(prev => {
      URL.revokeObjectURL(prev[i].url);
      return prev.filter((_, j) => j !== i);
    });
  };

  const blocked = photos.some(p => p.issues.some(x => x.level === 'block'));
  const canAnalyze = photos.length > 0 && !blocked && !checking && customerName.trim() && photoConsent && !isAnalyzing;

  /* ── 분석 시작 ── */
  const handleAnalyze = async () => {
    if (!canAnalyze) return;
    setIsAnalyzing(true);
    setApiError(null);

    // 비교 화면용 사본은 이 기기에만 남긴다(서버 저장 아님)
    await saveLocalPhoto(sessionId, { blob: photos[0].blob, face: photos[0].face });

    try {
      const form = new FormData();
      form.append('session_id', sessionId);
      photos.forEach((p, i) => form.append('image', p.blob, `photo-${i + 1}.jpg`));
      form.append('free_concern', freeConcern);
      form.append('customer_name', customerName);
      form.append('photo_consent', photoConsent ? 'yes' : 'no');
      form.append('photo_warnings', JSON.stringify(photos.map(p => p.issues.map(x => x.code))));
      if (retake) form.append('retake', 'yes');

      const res = await fetch('/api/analyze', { method: 'POST', body: form });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw Object.assign(new Error(body.error ?? `HTTP ${res.status}`), { status: res.status });
      }

      const { redirectUrl } = await res.json();
      setTimeout(() => router.push(redirectUrl), 400);
    } catch (err) {
      setIsAnalyzing(false);
      const status = (err as { status?: number }).status;
      setApiError(
        status === 401
          ? 'We couldn\'t confirm your payment. Please try again.'
          : status === 409
            ? 'This report has already been created. Open your report instead.'
            : 'Something went wrong with the analysis. Please try again in a moment.',
      );
    }
  };

  /* ── 분석 중 전체화면 오버레이 ── */
  if (isAnalyzing) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-white dark:bg-black">
        <div className="flex min-h-screen flex-col items-center justify-center py-12">
          <AnalysisProgress customerName={customerName} />
          <div className="mt-6 w-full max-w-md px-6">
            <p className="mb-3 text-center text-sm text-fog dark:text-neutral-400">
              While you wait: reviews from our customers in Korea
            </p>
            <ReviewSlider />
          </div>
        </div>
      </div>
    );
  }

  const pickers = (
    <div className="space-y-3">
      <label className="block cursor-pointer">
        <input
          ref={cameraInputRef}
          type="file"
          accept={ALLOWED.join(',')}
          capture="user"
          onChange={onChange}
          className="hidden"
          aria-label="Take a selfie"
          disabled={checking}
        />
        <div className={`${photos.length ? 'border-2 border-black text-black dark:border-white dark:text-white' : 'rounded-lg bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black'} flex items-center justify-center rounded-lg px-6 py-4 text-[17px] font-semibold transition-colors`}>
          <span>{photos.length ? 'Take another selfie' : 'Take a selfie now'}</span>
        </div>
      </label>

      <label className="block cursor-pointer">
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED.join(',')}
          onChange={onChange}
          className="hidden"
          aria-label="Choose from your photos"
          disabled={checking}
        />
        <div className="flex items-center justify-center rounded-lg border border-neutral-300 px-6 py-3 text-[15px] transition-colors hover:border-black dark:border-neutral-700 dark:hover:border-white">
          <span>Choose from your photos</span>
        </div>
      </label>

      <p className="pt-1 text-center text-xs text-fog dark:text-neutral-400">JPG, PNG or WebP</p>
    </div>
  );

  return (
    <div>
      {retake && (
        <p className="mb-4 border-l-2 border-black pl-4 text-[15px] leading-relaxed dark:border-white">
          Free retake: your first photos didn&apos;t agree with each other, so let&apos;s try again in better light.
          Daylight from a window, facing it straight on, works best.
        </p>
      )}

      {/* 사진 목록 + 점검 결과 */}
      {photos.length > 0 && (
        <ul className="mb-4 space-y-3">
          {photos.map((p, i) => {
            const blocks = p.issues.filter(x => x.level === 'block');
            const warns = p.issues.filter(x => x.level === 'warn');
            return (
              <li key={p.url} className="flex gap-3 border-b border-line pb-3 dark:border-neutral-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Photo ${i + 1}`} className="h-24 w-20 flex-shrink-0 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[15px] font-semibold">Photo {i + 1}</p>
                    <button onClick={() => removePhoto(i)} className="icon-btn text-sm text-fog underline underline-offset-4 hover:text-black dark:text-neutral-400 dark:hover:text-white">
                      Remove
                    </button>
                  </div>
                  {blocks.length === 0 && warns.length === 0 && (
                    <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-400">
                      {p.faceCheckRan ? 'Face found, lighting looks even.' : 'Lighting looks even.'}
                    </p>
                  )}
                  {blocks.map(x => (
                    <p key={x.code} className="mt-1 text-sm text-red-700 dark:text-red-400">{x.message}</p>
                  ))}
                  {warns.map(x => (
                    <p key={x.code} className="mt-1 text-sm text-amber-700 dark:text-amber-400">{x.message}</p>
                  ))}
                  {warns.length > 0 && blocks.length === 0 && (
                    <p className="mt-1 text-xs text-fog dark:text-neutral-400">You can still use it, but a retake in better light is more accurate.</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {checking && (
        <p className="mb-3 text-center text-[15px] text-fog dark:text-neutral-400">
          Checking your photo on this device…
        </p>
      )}

      {photos.length < MAX_PHOTOS && pickers}

      {photos.length > 0 && photos.length < MAX_PHOTOS && (
        <p className="mt-3 text-sm leading-relaxed text-fog dark:text-neutral-400">
          <b className="text-black dark:text-white">Optional: add {photos.length === 1 ? '1–2 more photos' : '1 more photo'}</b> in a different spot or light.
          We analyze them together and tell you if they disagree, so one bad light can&apos;t fool the result.
        </p>
      )}

      <p className="mt-3 text-xs leading-relaxed text-fog dark:text-neutral-400">
        The checks above run on your device: your browser finds where your face is and measures the light. Nothing from
        this step is sent anywhere. Glasses and bold makeup aren&apos;t detected, so remove tinted glasses and keep makeup light.
      </p>

      {/* 파일 유효성 오류 */}
      {fileError && (
        <p className="mt-3 text-[15px] text-red-700 dark:text-red-400">
          {fileError}
        </p>
      )}

      {/* API 오류 */}
      {apiError && (
        <p className="mt-3 text-[15px] text-red-700 dark:text-red-400">
          {apiError}
        </p>
      )}

      {/* 이름 입력 */}
      <div className="mt-5">
        <label className="mb-2 block text-[15px] font-semibold">
          What name should we put on your report?{' '}
          <span className="font-normal text-fog dark:text-neutral-400">(required)</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value.slice(0, 30))}
            placeholder="e.g. Emma"
            maxLength={30}
            className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-neutral-400 focus:border-black dark:border-neutral-700 dark:bg-black dark:text-white dark:focus:border-white"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400">
            {customerName.length}/30
          </span>
        </div>
      </div>

      {/* 자유 고민 입력 */}
      {!retake && (
        <div className="mt-5">
          <label className="mb-2 block text-[15px] font-semibold">
            Last one: anything else you&apos;d like us to answer?{' '}
            <span className="font-normal text-fog dark:text-neutral-400">(optional)</span>
          </label>
          <div className="relative">
            <textarea
              value={freeConcern}
              onChange={(e) => setFreeConcern(e.target.value.slice(0, 200))}
              placeholder="e.g. I&apos;m supposedly cool-toned, so why doesn&apos;t pink suit me?"
              rows={3}
              className="resize-none w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-neutral-400 focus:border-black dark:border-neutral-700 dark:bg-black dark:text-white dark:focus:border-white"
            />
            <span className="absolute bottom-3 right-4 text-xs text-neutral-400">
              {freeConcern.length}/200
            </span>
          </div>
        </div>
      )}

      {/* 사진 처리 동의 (필수) — 사진 정책 2026-12-16 */}
      <label className="mt-6 flex cursor-pointer items-start gap-3 border-y border-line py-4 dark:border-neutral-800">
        <input
          type="checkbox"
          checked={photoConsent}
          onChange={(e) => setPhotoConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 flex-shrink-0 accent-black"
        />
        <span className="text-sm leading-relaxed text-fog dark:text-neutral-400">
          I agree that my photo{photos.length > 1 ? 's' : ''} will be sent to Anthropic, our AI provider, only to analyze my colors.
          ColorLab doesn&apos;t save the photo on our servers, and nobody on our team looks at it. Anthropic deletes it within
          30 days (longer only if it&apos;s flagged for misuse or the law requires it) and doesn&apos;t use it to
          train models. We don&apos;t use it to identify you or to make a face scan. A copy stays on this device only,
          for the side-by-side color comparison in your report, and you can remove it there.{' '}
          <a href="/privacy#photos" target="_blank" className="font-semibold text-black underline underline-offset-4 dark:text-white">
            Privacy Policy
          </a>
        </span>
      </label>

      {/* 소요 시간 안내 */}
      <p className="mt-3 text-center text-sm text-fog dark:text-neutral-400">
        The analysis takes about 1½–2 minutes.
      </p>

      {blocked && (
        <p className="mt-2 text-center text-sm text-red-700 dark:text-red-400">Remove or replace the photo marked in red to continue.</p>
      )}

      {/* 분석 버튼 */}
      <button
        onClick={handleAnalyze}
        disabled={!canAnalyze}
        className="mt-3 w-full rounded-lg bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black py-4 text-[17px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30"
      >
        {photos.length > 1 ? `Analyze my ${photos.length} photos` : 'Start my analysis'}
      </button>
    </div>
  );
}
