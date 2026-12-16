import { useMutation } from '@apollo/client';
import { APPLY_COUPON, REMOVE_COUPON } from '@/gql/queries';
import { bookingStorage } from '@/utils/booking-storage';

const USAGE_KEY = 'couponUsageId';
import { getWebTrackingForBooking } from '@/utils/web-tracking';

interface ReserveCouponArgs {
  code: string;
  patientId: string;
  appointmentId: string;
  centerId: string;
  serviceId: string;
  priceRupees: number;
}

export interface ReservedCoupon {
  ok: boolean;
  /** Server-quoted amount after the discount — authoritative, unlike the preview. */
  netPaise?: number;
  message?: string;
}

/**
 * Reserves a previewed coupon against a real appointment. The server also
 * stamps the promotion on the appointment, so the invoice picks it up.
 * Never throws: a coupon problem must not block the booking.
 */
export function useReserveCoupon() {
  const [applyCoupon] = useMutation(APPLY_COUPON);

  return async (args: ReserveCouponArgs): Promise<ReservedCoupon> => {
    const webTracking = getWebTrackingForBooking();
    try {
      const { data } = await applyCoupon({
        variables: {
          input: {
            code: args.code,
            patientId: args.patientId,
            appointmentId: args.appointmentId,
            centerId: args.centerId,
            serviceId: args.serviceId,
            invoiceAmountPaise: Math.round(args.priceRupees * 100),
            anonymousId: webTracking?.anonymousId,
            sessionId: webTracking?.sessionId,
          },
        },
      });
      const result = data?.applyCoupon;
      if (result?.ok) {
        if (result.usage?._id) bookingStorage.setItem(USAGE_KEY, String(result.usage._id));
        return { ok: true, netPaise: result.usage?.quote?.netPaise ?? undefined };
      }
      return { ok: false, message: result?.message ?? undefined };
    } catch (error) {
      console.error('⚠️ applyCoupon failed:', error);
      return { ok: false };
    }
  };
}

/** Remember a reservation made elsewhere, so a failed payment can give it back. */
export function rememberCouponReservation(usageId: unknown) {
  if (usageId) bookingStorage.setItem(USAGE_KEY, String(usageId));
}

/** Forget it once the booking is paid, so it is never released by mistake. */
export function forgetCouponReservation() {
  bookingStorage.removeItem(USAGE_KEY);
}

/**
 * Gives the reserved coupon back when a booking attempt fails (payment error,
 * order could not be created). Without this the code stays "used" by a booking
 * that never happened. Never throws.
 */
export function useReleaseCoupon() {
  const [removeCoupon] = useMutation(REMOVE_COUPON);

  return async () => {
    const usageId = bookingStorage.getItem(USAGE_KEY);
    if (!usageId) return;
    bookingStorage.removeItem(USAGE_KEY);
    try {
      await removeCoupon({ variables: { usageId } });
    } catch (error) {
      console.error('⚠️ Could not release the coupon:', error);
    }
  };
}
