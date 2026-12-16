'use client';

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type ChangeEvent,
} from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnalysisProgress } from '@/components/loading/AnalysisProgress';
import ReviewSlider from '@/components/loading/ReviewSlider';

interface Props {
  sessionId: string;
}

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'] as const;

export default function UploadZone({ sessionId }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [freeConcern, setFreeConcern] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [photoConsent, setPhotoConsent] = useState(false);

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

  const validate = useCallback((f: File): string | null => {
    if (!(ALLOWED as readonly string[]).includes(f.type))
      return 'Please upload a JPG, PNG or WebP image.';
    if (f.size > MAX_BYTES) return 'The file must be 10MB or smaller.';
    return null;
  }, []);

  const applyFile = useCallback((f: File) => {
    const err = validate(f);
    if (err) { setFileError(err); return; }
    setFileError(null);
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  }, [validate]);

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    setFileError(null);
    if (inputRef.current) inputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) applyFile(f);
  };

  /* ── 분석 시작 ── */
  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setApiError(null);

    try {
      const form = new FormData();
      form.append('session_id', sessionId);
      form.append('image', file);
      form.append('free_concern', freeConcern);
      form.append('customer_name', customerName);
      form.append('photo_consent', photoConsent ? 'yes' : 'no');

      const res = await fetch('/api/analyze', { method: 'POST', body: form });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }

      const { redirectUrl } = await res.json();
      setTimeout(() => router.push(redirectUrl), 400);
    } catch (err) {
      setIsAnalyzing(false);
      setApiError(
        err instanceof Error && err.message === '401'
          ? 'We couldn\'t confirm your payment. Please try again.'
          : 'Something went wrong with the analysis. Please try again in a moment.',
      );
    }
  };

  /* ── 분석 중 전체화면 오버레이 ── */
  if (isAnalyzing) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-white dark:bg-gray-900">
        <div className="flex min-h-screen flex-col items-center justify-center py-12">
          <AnalysisProgress customerName={customerName} />
          <div className="mt-6 w-full max-w-md px-6">
            <p className="mb-3 text-center text-xs text-gray-500 dark:text-gray-400">
              While you wait: reviews from our customers in Korea
            </p>
            <ReviewSlider />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 업로드 영역 */}
      {!preview ? (
        <div className="space-y-3">
          {/* 1순위: 지금 바로 셀카 찍기 */}
          <label className="block cursor-pointer">
            <input
              ref={cameraInputRef}
              type="file"
              accept={ALLOWED.join(',')}
              capture="user"
              onChange={onChange}
              className="hidden"
              aria-label="Take a selfie"
            />
            <div className="bg-[#7C3AED] hover:opacity-90 active:opacity-80 text-white font-bold py-4 px-6 rounded-2xl text-center shadow-lg shadow-violet-200 transition-all flex items-center justify-center gap-2">
              <span className="text-xl">📷</span>
              <span>Take a selfie now</span>
            </div>
          </label>

          {/* 2순위: 갤러리에서 선택 */}
          <label className="block cursor-pointer">
            <input
              ref={inputRef}
              type="file"
              accept={ALLOWED.join(',')}
              onChange={onChange}
              className="hidden"
              aria-label="Choose from your photos"
            />
            <div className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium py-3 px-6 rounded-2xl text-center text-sm transition-all flex items-center justify-center gap-2">
              <span>🖼️</span>
              <span>Choose from your photos</span>
            </div>
          </label>

          <p className="text-center text-xs text-gray-400 pt-1">JPG · PNG · WebP · up to 10MB</p>
        </div>
      ) : (
        /* 미리보기 */
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src={preview}
            alt="Preview of your uploaded photo"
            width={600}
            height={600}
            className="max-h-80 w-full object-cover"
            unoptimized
          />
          <button
            onClick={removeFile}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white transition-opacity hover:bg-black/70"
            aria-label="Remove photo"
          >
            ✕
          </button>
          <div className="bg-black/30 px-4 py-2 text-center">
            <p className="truncate text-xs text-white/80">{file?.name}</p>
          </div>
        </div>
      )}

      {/* 파일 유효성 오류 */}
      {fileError && (
        <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-500">
          {fileError}
        </p>
      )}

      {/* API 오류 */}
      {apiError && (
        <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-500">
          {apiError}
        </p>
      )}

      {/* 이름 입력 */}
      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          What name should we put on your report?{' '}
          <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value.slice(0, 30))}
            placeholder="e.g. Emma"
            maxLength={30}
            className="w-full rounded-2xl border-2 border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition-colors placeholder:text-gray-300 focus:border-violet-300 focus:bg-white"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-300">
            {customerName.length}/30
          </span>
        </div>
      </div>

      {/* 자유 고민 입력 */}
      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Last one: anything else you&apos;d like us to answer?{' '}
          <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <div className="relative">
          <textarea
            value={freeConcern}
            onChange={(e) => setFreeConcern(e.target.value.slice(0, 200))}
            placeholder="e.g. I&apos;m supposedly cool-toned, so why doesn&apos;t pink suit me?"
            rows={3}
            className="w-full resize-none rounded-2xl border-2 border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition-colors placeholder:text-gray-300 focus:border-violet-300 focus:bg-white"
          />
          <span className="absolute bottom-3 right-4 text-xs text-gray-300">
            {freeConcern.length}/200
          </span>
        </div>
      </div>

      {/* 사진 처리 동의 (필수) — 사진 정책 2026-12-16 */}
      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-gray-100 bg-gray-50 p-4">
        <input
          type="checkbox"
          checked={photoConsent}
          onChange={(e) => setPhotoConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#7C3AED]"
        />
        <span className="text-xs leading-relaxed text-gray-600">
          I agree that my photo will be sent to Anthropic, our AI provider, only to analyze my colors.
          ColorLab doesn&apos;t save the photo, and nobody on our team looks at it. Anthropic deletes it within
          30 days (longer only if it&apos;s flagged for misuse or the law requires it) and doesn&apos;t use it to
          train models. We don&apos;t use it to identify you or to make a face scan.{' '}
          <a href="/privacy#photos" target="_blank" className="font-semibold text-[#7C3AED] underline">
            Privacy Policy
          </a>
        </span>
      </label>

      {/* 소요 시간 안내 */}
      <p className="mt-3 text-center text-xs text-gray-400">
        The analysis takes about 1½–2 minutes.
      </p>

      {/* 분석 버튼 */}
      <button
        onClick={handleAnalyze}
        disabled={!file || !customerName.trim() || !photoConsent || isAnalyzing}
        className="mt-3 w-full rounded-2xl bg-[#7C3AED] py-4 text-base font-bold text-white shadow-lg shadow-violet-200 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Start my analysis →
      </button>

      {file && (
        <button
          onClick={removeFile}
          className="mt-3 w-full rounded-2xl border-2 border-gray-100 py-3 text-sm font-medium text-gray-500 transition-colors hover:border-gray-200 hover:text-gray-700"
        >
          Choose a different photo
        </button>
      )}
    </div>
  );
}
