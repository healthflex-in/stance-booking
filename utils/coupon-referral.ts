/**
 * Resolves a referral code's owner into the category/referral fields a new
 * patient's Lead record should carry from the moment it's created (phone
 * verify) — instead of the generic 'WEBSITE' default, which otherwise sticks
 * until a much later coupon-apply step (or never, if that step is skipped).
 *
 * Deliberately NOT eligibility-aware (no patientId/appointmentId exist yet at
 * this point) — this is pure "who does this code belong to", independent of
 * whether the code will end up being usable. The real coupon reservation
 * (applyCoupon) still runs later in the flow and is the source of truth for
 * the discount itself; this only gets the dashboard-facing attribution in
 * place earlier so it isn't lost if the user never reaches/completes the
 * coupon-apply step.
 */

export type CouponOwnerInfo = {
  status?: string | null;
  ownerPatient?: string | null;
  ownerExternalUser?: string | null;
  ownerPatientDetails?: { profileData?: { firstName?: string | null; lastName?: string | null } | null } | null;
  ownerExternalUserDetails?: {
    profileData?: { firstName?: string | null; lastName?: string | null; externalType?: string | null } | null;
  } | null;
} | null | undefined;

export type ResolvedReferral = {
  category: 'REFERRAL';
  referral: { type: string; user?: string; name?: string };
};

function referralTypeForExternal(externalType?: string | null): string {
  switch (externalType) {
    case 'DOCTOR':
    case 'REFERRING_DOCTOR_GP':
      return 'DOCTOR';
    case 'CONSULTANT':
      return 'CONSULTANT';
    case 'GYM_TRAINER':
      return 'GYM_TRAINER';
    case 'ACADEMICS':
      return 'ACADEMICS';
    case 'PARTNERSHIP':
      return 'PARTNERSHIP';
    case 'CORPORATE':
      return 'CORPORATE';
    case 'RUN_CLUB':
      return 'RUN_CLUB';
    case 'INFLUENCER':
      return 'INFLUENCER';
    default:
      return 'EXTERNAL';
  }
}

function joinName(first?: string | null, last?: string | null): string | undefined {
  const name = [first, last].filter(Boolean).join(' ').trim();
  return name || undefined;
}

export function resolveCouponOwnerReferral(couponCode: CouponOwnerInfo): ResolvedReferral | null {
  if (!couponCode || couponCode.status !== 'ACTIVE') return null;

  if (couponCode.ownerPatient) {
    return {
      category: 'REFERRAL',
      referral: {
        type: 'PATIENT',
        user: couponCode.ownerPatient,
        name: joinName(
          couponCode.ownerPatientDetails?.profileData?.firstName,
          couponCode.ownerPatientDetails?.profileData?.lastName,
        ),
      },
    };
  }

  if (couponCode.ownerExternalUser) {
    const profile = couponCode.ownerExternalUserDetails?.profileData;
    return {
      category: 'REFERRAL',
      referral: {
        type: referralTypeForExternal(profile?.externalType),
        user: couponCode.ownerExternalUser,
        name: joinName(profile?.firstName, profile?.lastName),
      },
    };
  }

  return null;
}
