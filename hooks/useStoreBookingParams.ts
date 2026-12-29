'use client';

import { useEffect } from 'react';
import { parseBookingParams, storeBookingParamsInSession, captureUTMParams } from '@/utils/booking-params';

/**
 * Hook that captures and stores booking params (including ref) on every page load.
 * Call this at the top of any page that needs to preserve booking params across navigation.
 *
 * This ensures that the `ref` parameter (and other booking params) persists even after
 * router navigation, since Next.js router.push/replace may not preserve query params.
 *
 * Usage:
 *   export default function MyPage() {
 *     useStoreBookingParams();
 *     // ... rest of component
 *   }
 */
export function useStoreBookingParams() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    console.log('[useStoreBookingParams] Running on URL:', window.location.href);

    // Capture UTM params for analytics
    captureUTMParams();

    // Parse and store booking params from URL using window.location.search
    // This is more reliable than useSearchParams() which sometimes has timing issues
    const urlParams = new URLSearchParams(window.location.search);
    const bookingParams = parseBookingParams(urlParams);

    console.log('[useStoreBookingParams] Parsed params:', bookingParams);

    if (Object.keys(bookingParams).length > 0) {
      storeBookingParamsInSession(bookingParams);

      // Log for debugging
      if (bookingParams.ref) {
        console.log('[useStoreBookingParams] ✓ Stored ref:', bookingParams.ref);
      }

      console.log('[useStoreBookingParams] All stored params:', bookingParams);
    }
  }, []); // Run once on mount
}
