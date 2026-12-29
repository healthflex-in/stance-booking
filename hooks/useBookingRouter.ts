'use client';

import { useRouter } from 'next/navigation';
import { appendBookingParams } from '@/utils/booking-params';

/**
 * Custom router hook that automatically preserves booking params (including ref)
 * across navigation. Wraps Next.js useRouter to append params to push/replace calls.
 *
 * Usage:
 *   const router = useBookingRouter();
 *   router.push('/page') // Automatically appends ?ref=STANCE-N9T29F if stored
 */
export function useBookingRouter() {
  const router = useRouter();

  return {
    push: (href: string, options?: any) => {
      const pathWithParams = appendBookingParams(href);
      return router.push(pathWithParams, options);
    },
    replace: (href: string, options?: any) => {
      const pathWithParams = appendBookingParams(href);
      return router.replace(pathWithParams, options);
    },
    prefetch: (href: string, options?: any) => {
      const pathWithParams = appendBookingParams(href);
      return router.prefetch(pathWithParams, options);
    },
    back: () => router.back(),
    forward: () => router.forward(),
    refresh: () => router.refresh(),
  };
}
