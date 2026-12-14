'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getDefaultOrganization } from '@/utils/booking-config';
import { captureUTMParams, parseBookingParams, storeBookingParamsInSession } from '@/utils/booking-params';

export default function Home() {
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    // Only redirect once
    if (!hasRedirected.current) {
      hasRedirected.current = true;

      console.log('[Home] Initial URL:', window.location.href);
      console.log('[Home] Search string:', window.location.search);

      // Capture UTM params BEFORE redirecting — router.replace() strips the query string
      // so utm_source=facebook&utm_term=page must be persisted to tabStorage now.
      captureUTMParams();

      // Also capture and store booking params (including ref, anonymous_id, etc.)
      const urlParams = new URLSearchParams(window.location.search);
      const bookingParams = parseBookingParams(urlParams);
      console.log('[Home] Parsed booking params:', bookingParams);

      if (Object.keys(bookingParams).length > 0) {
        storeBookingParamsInSession(bookingParams);
        console.log('[Home] ✓ Stored booking params');

        if (bookingParams.ref) {
          console.log('[Home] ✓ Stored ref:', bookingParams.ref);
        }
      }

      const defaultOrg = getDefaultOrganization();

      // Preserve any query params (UTMs, booking params) in the redirect URL
      // so they're also available on the destination page via useSearchParams.
      const search = window.location.search; // e.g. "?utm_source=facebook&utm_term=page&ref=STANCE-N9T29F"
      const redirectUrl = `/${defaultOrg.slug}${search}`;
      console.log('[Home] Redirecting to:', redirectUrl);
      router.replace(redirectUrl);
    }
  }, []); // Empty dependencies - only run once

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );
}
