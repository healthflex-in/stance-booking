import { useMutation } from '@apollo/client';
import { APPLY_COUPON } from '@/gql/queries';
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
        return { ok: true, netPaise: result.usage?.quote?.netPaise ?? undefined };
      }
      return { ok: false, message: result?.message ?? undefined };
    } catch (error) {
      console.error('⚠️ applyCoupon failed:', error);
      return { ok: false };
    }
  };
}
