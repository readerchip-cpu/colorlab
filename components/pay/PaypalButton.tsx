'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  sessionId: string;
}

// PayPal SDK 타입은 최소한만 선언 (any 허용)
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    paypal?: any;
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export default function PaypalButton({ sessionId }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'processing' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!CLIENT_ID) {
      setStatus('error');
      setError('PayPal is not configured. (NEXT_PUBLIC_PAYPAL_CLIENT_ID)');
      return;
    }

    let cancelled = false;

    const renderButtons = () => {
      if (renderedRef.current || cancelled || !window.paypal || !containerRef.current) return;
      renderedRef.current = true;
      setStatus('ready');

      window.paypal
        .Buttons({
          style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' },
          createOrder: async () => {
            const res = await fetch('/api/paypal/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sessionId }),
            });
            const data = await res.json();
            if (!res.ok || !data.orderID) {
              throw new Error(data.error || 'create order failed');
            }
            return data.orderID as string;
          },
          onApprove: async (data: { orderID: string }) => {
            setStatus('processing');
            try {
              const res = await fetch('/api/paypal/capture-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderID: data.orderID, sessionId }),
              });
              const result = await res.json();
              if (!res.ok || !result.success) {
                setStatus('error');
                setError('Your payment went through, but something went wrong on our side. Please contact support.');
                return;
              }
              window.location.href = `/upload/${sessionId}`;
            } catch {
              setStatus('error');
              setError('Something went wrong confirming your payment. Please contact support.');
            }
          },
          onError: () => {
            setStatus('error');
            setError('Something went wrong with PayPal. Please try again in a moment.');
          },
          onCancel: () => {
            // 사용자가 취소 — 조용히 무시
          },
        })
        .render(containerRef.current);
    };

    if (window.paypal) {
      renderButtons();
      return () => {
        cancelled = true;
      };
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-paypal-sdk]');
    if (existing) {
      existing.addEventListener('load', renderButtons);
      return () => {
        cancelled = true;
        existing.removeEventListener('load', renderButtons);
      };
    }

    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=USD&locale=en_US&disable-funding=venmo`;
    script.async = true;
    script.dataset.paypalSdk = 'true';
    script.onload = renderButtons;
    script.onerror = () => {
      setStatus('error');
      setError("Couldn't load PayPal. Check your connection and refresh the page.");
    };
    document.body.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (status === 'processing') {
    return (
      <div className="flex items-center justify-center gap-3 py-6 text-sm text-gray-500 dark:text-gray-400">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-black" />
        Confirming your payment...
      </div>
    );
  }

  return (
    <div>
      {status === 'loading' && (
        <div className="py-4 text-center text-sm text-gray-400 dark:text-gray-500">
          Loading PayPal...
        </div>
      )}
      <div ref={containerRef} />
      {error && (
        <div className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-500 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}
    </div>
  );
}
