'use client'

/**
 * Collapsible coupon-code entry for the booking checkout flow.
 *
 * This component is preview-only: it calls `validateCoupon` to show the
 * visitor what a code would do, but never reserves it. The screen that owns
 * the actual booking (e.g. NewUserOnlinePaymentConfirmation) is responsible
 * for calling `applyCoupon` with the real appointmentId once one exists, and
 * must treat that response's quote as the authoritative final amount — not
 * the preview computed here.
 *
 * States: collapsed → empty / checking / valid / invalid. A code prefilled
 * from the URL (via lib/tracking.ts) starts expanded and auto-validates on
 * mount. If centerId/serviceId change while a code is valid, it re-validates
 * automatically (service/centre-changed case from the PRD).
 */

import React, { useEffect, useRef, useState } from 'react'
import { useLazyQuery } from '@apollo/client'
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Tag,
  X,
  CheckCircle2,
} from 'lucide-react'
import { VALIDATE_COUPON } from '@/gql/queries'
import { Button, Input } from '@/components/ui-atoms'
import AvailableCouponsDrawer from './AvailableCouponsDrawer'

export type BenefitMechanism =
  | 'ATTRIBUTION_ONLY'
  | 'FLAT_DISCOUNT'
  | 'PERCENTAGE_DISCOUNT'
  | 'FUTURE_CREDIT'
  | 'BONUS_SESSIONS'
  | 'BUY_X_GET_Y'
  | 'DUAL_SIDED_REFERRAL'
  | 'FIXED_PROMOTIONAL_PRICE'

export interface CouponPreview {
  code: string
  mechanism: BenefitMechanism
  discountPaise: number
  originalPaise: number
  netPaise: number
  /** Server-written sentence stating exactly what the code gives (amount / session count). */
  benefitSummary?: string
  /** Pre-application message rendered by backend */
  preApplicationMessage?: string
  /** Post-application message rendered by backend */
  postApplicationMessage?: string
  /** Actual discount amount in rupees */
  actualDiscount?: number
  /** Terms and conditions for the campaign */
  termsAndConditions?: string
}

interface CouponEntryProps {
  /** Prefilled code, e.g. from a ?coupon= URL param. Auto-validates once on mount. */
  initialCode?: string
  patientId?: string
  centerId?: string
  serviceId?: string
  serviceName?: string
  /** Current line price in paise — used as an estimate; ignored server-side once serviceId resolves a real Service.price. */
  invoiceAmountPaise: number
  onPreviewChange: (preview: CouponPreview | null) => void
  /** Disable all interaction, e.g. while the booking itself is being created/paid. */
  disabled?: boolean
  /**
   * Whether the discount shown actually reduces what's being charged right
   * now. False for flows where the visitor is only paying a booking token —
   * the coupon still gets reserved and attached to the appointment, but the
   * token amount itself must never be discounted. Defaults to true.
   */
  discountAppliesNow?: boolean
  /** What is charged today when the discount does not apply now. */
  chargedTodayNote?: string
}

const MECHANISM_COPY: Record<BenefitMechanism, string> = {
  ATTRIBUTION_ONLY:
    'This code tracks where your booking came from. No discount applies to this payment.',
  FLAT_DISCOUNT: 'Discount applied to this payment.',
  PERCENTAGE_DISCOUNT: 'Discount applied to this payment.',
  FIXED_PROMOTIONAL_PRICE: 'Promotional price applied to this payment.',
  DUAL_SIDED_REFERRAL: 'Referral code applied.',
  FUTURE_CREDIT: 'Credit will be added to your account after this booking.',
  BONUS_SESSIONS: 'Bonus sessions will be added to your account.',
  BUY_X_GET_Y: 'Bonus offer will be applied to your account.',
}

/** Rupees display that only shows decimals when the amount isn't a whole rupee. */
export function formatPaiseAsRupees(paise: number): string {
  const rupees = paise / 100
  return rupees % 1 === 0 ? rupees.toString() : rupees.toFixed(2)
}

export default function CouponEntry({
  initialCode,
  patientId,
  centerId,
  serviceId,
  serviceName,
  invoiceAmountPaise,
  onPreviewChange,
  disabled,
  discountAppliesNow = true,
  chargedTodayNote = "Today you only pay the booking token, which isn't discounted.",
}: CouponEntryProps) {
  const [expanded, setExpanded] = useState(!!initialCode)
  const [code, setCode] = useState((initialCode ?? '').toUpperCase())
  const [status, setStatus] = useState<
    'idle' | 'checking' | 'valid' | 'invalid'
  >('idle')
  const [message, setMessage] = useState<string | null>(null)
  const [preview, setPreview] = useState<CouponPreview | null>(null)
  const [applied, setApplied] = useState(false)
  const [showAvailableCoupons, setShowAvailableCoupons] = useState(false)
  const autoCheckedRef = useRef(false)
  const lastValidatedScopeRef = useRef<{
    centerId?: string
    serviceId?: string
  } | null>(null)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  const [runValidate] = useLazyQuery(VALIDATE_COUPON, {
    fetchPolicy: 'network-only',
  })

  const validate = async (codeToCheck: string) => {
    const trimmed = codeToCheck.trim()
    if (!trimmed) return
    setStatus('checking')
    setMessage(null)
    try {
      const { data, error } = await runValidate({
        variables: {
          input: {
            code: trimmed,
            patientId: patientId || undefined,
            centerId: centerId || undefined,
            serviceId: serviceId || undefined,
            invoiceAmountPaise,
          },
        },
      })
      // A server-side exception resolves with no data rather than throwing —
      // log it so a real backend bug doesn't hide behind a generic message.
      if (error) console.error('❌ validateCoupon returned an error:', error)
      const result = data?.validateCoupon
      if (result?.valid && result.quote) {
        const nextPreview: CouponPreview = {
          code: trimmed.toUpperCase(),
          mechanism: result.quote.mechanism,
          discountPaise: result.quote.discountPaise ?? 0,
          originalPaise: result.quote.originalPaise ?? invoiceAmountPaise,
          netPaise: result.quote.netPaise ?? invoiceAmountPaise,
          benefitSummary: result.quote.benefitSummary ?? undefined,
          preApplicationMessage:
            result.communication?.preApplicationMessage ?? undefined,
          postApplicationMessage:
            result.communication?.postApplicationMessage ?? undefined,
          actualDiscount: result.communication?.actualDiscount ?? undefined,
          termsAndConditions: result.campaign?.termsAndConditions ?? undefined,
        }
        setStatus('valid')
        setApplied(true)
        setPreview(nextPreview)
        lastValidatedScopeRef.current = { centerId, serviceId }
        onPreviewChange(nextPreview)
      } else {
        setStatus('invalid')
        setApplied(false)
        setMessage(result?.message || "This code isn't valid")
        setPreview(null)
        onPreviewChange(null)
      }
    } catch (err) {
      console.error('❌ validateCoupon failed:', err)
      setStatus('invalid')
      setApplied(false)
      setMessage('Could not check this code right now. Please try again.')
      setPreview(null)
      onPreviewChange(null)
    }
  }

  // Auto-validate a URL-prefilled code once, on mount.
  useEffect(() => {
    if (initialCode && !autoCheckedRef.current) {
      autoCheckedRef.current = true
      validate(initialCode)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  // Re-validate a currently-applied code if centre/service changes underneath it.
  useEffect(() => {
    if (status !== 'valid' || !lastValidatedScopeRef.current) return
    const prev = lastValidatedScopeRef.current
    if (prev.centerId !== centerId || prev.serviceId !== serviceId) {
      validate(code)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [centerId, serviceId])

  const handleApply = () => {
    if (status === 'valid') {
      setApplied(true)
    } else {
      validate(code)
    }
  }

  const handleRemove = () => {
    setStatus('idle')
    setMessage(null)
    setPreview(null)
    setCode('')
    setApplied(false)
    lastValidatedScopeRef.current = null
    onPreviewChange(null)
  }

  if (!expanded) {
    return (
      <button
        type='button'
        onClick={() => setExpanded(true)}
        disabled={disabled}
        className='w-full flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-3 mb-6 text-left disabled:opacity-50'
      >
        <span className='flex items-center gap-2 text-sm font-medium text-[#203A37]'>
          <Tag className='w-4 h-4' />
          Have a coupon code?
        </span>
        <ChevronDown className='w-4 h-4 text-gray-400' />
      </button>
    )
  }

  return (
    <div className='rounded-2xl border border-gray-200 bg-white p-4 mb-6'>
      <button
        type='button'
        onClick={() => !preview && setExpanded(false)}
        className='w-full flex items-center justify-between mb-3'
      >
        <span className='flex items-center gap-2 text-sm font-semibold text-gray-900'>
          <Tag className='w-4 h-4' />
          Coupon Code
        </span>
        {!preview && <ChevronUp className='w-4 h-4 text-gray-400' />}
      </button>

      <div className='flex items-start gap-2'>
        <div className='flex-1'>
          <Input
            value={code}
            onChange={(e) => {
              const newCode = e.target.value.toUpperCase()
              setCode(newCode)
              if (status === 'invalid') {
                setStatus('idle')
                setMessage(null)
              }

              // Auto-validate after user stops typing (preview)
              if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current)
              }
              if (newCode.trim()) {
                debounceTimerRef.current = setTimeout(() => {
                  validate(newCode)
                }, 500)
              }
            }}
            placeholder='Enter coupon code'
            disabled={disabled || status === 'checking'}
            aria-invalid={status === 'invalid'}
            className={status === 'invalid' ? 'border-red-500' : undefined}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                if (debounceTimerRef.current) {
                  clearTimeout(debounceTimerRef.current)
                }
                handleApply()
              }
            }}
          />
        </div>
        <Button
          type='button'
          variant='primary'
          size='md'
          onClick={handleApply}
          isLoading={status === 'checking'}
          disabled={disabled || !code.trim() || status === 'checking' || applied}
        >
          {status === 'checking' ? (
            'Checking…'
          ) : applied ? (
            <span className='flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4' />
              Applied
            </span>
          ) : (
            'Apply'
          )}
        </Button>
      </div>

      {status === 'valid' && preview ? (
        <>
          {applied ? (
            // After clicking Apply: Show post-application message
            <>
              <div
                role='status'
                className='mt-3 flex items-start justify-between gap-3 rounded-xl bg-green-50 border border-green-200 px-3 py-3'
              >
                <div className='flex items-start gap-2 min-w-0'>
                  <CheckCircle2 className='w-5 h-5 text-green-600 flex-shrink-0 mt-0.5' />
                  <div className='min-w-0'>
                    <p className='text-sm font-semibold text-green-900'>
                      {preview.code} applied
                    </p>
                    <p className='text-xs text-green-800 mt-0.5'>
                      {preview.postApplicationMessage
                        ? preview.postApplicationMessage
                        : preview.discountPaise > 0
                          ? discountAppliesNow
                            ? `You save ₹${formatPaiseAsRupees(preview.discountPaise)} on this payment.`
                            : `You'll save ₹${formatPaiseAsRupees(preview.discountPaise)} on your invoice after the visit (₹${formatPaiseAsRupees(preview.originalPaise)} → ₹${formatPaiseAsRupees(preview.netPaise)}). ${chargedTodayNote}`
                          : preview.benefitSummary ||
                            MECHANISM_COPY[preview.mechanism]}
                    </p>
                  </div>
                </div>
                <button
                  type='button'
                  onClick={handleRemove}
                  disabled={disabled}
                  aria-label='Remove coupon'
                  className='flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-red-600 disabled:opacity-50 flex-shrink-0'
                >
                  <X className='w-3.5 h-3.5' />
                  Remove
                </button>
              </div>
            </>

          ) : (
            // Before clicking Apply: Show pre-application message
            <>
              {preview.preApplicationMessage && (
                <div className='mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg'>
                  <p className='text-sm text-blue-900'>
                    {preview.preApplicationMessage}
                  </p>
                </div>
              )}
            </>
          )}
          {preview.termsAndConditions && (
            <div className='mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg'>
              <p className='text-xs font-semibold text-amber-900 mb-2'>
                Terms & Conditions:
              </p>
              <p className='text-sm text-amber-800 whitespace-pre-wrap'>
                {preview.termsAndConditions}
              </p>
            </div>
          )}
        </>
      ) : null}

      {status === 'invalid' && message && (
        <>
          <div
            role='alert'
            className='mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5'
          >
            <AlertCircle className='w-4 h-4 text-red-600 flex-shrink-0 mt-0.5' />
            <div className='flex-1'>
              <p className='text-xs text-red-800'>{message}</p>
              <button
                type='button'
                onClick={() => setShowAvailableCoupons(true)}
                className='text-xs font-medium text-red-600 hover:text-red-700 mt-1.5'
              >
                See other coupons available for you →
              </button>
            </div>
          </div>
        </>
      )}

      <AvailableCouponsDrawer
        isOpen={showAvailableCoupons}
        onClose={() => setShowAvailableCoupons(false)}
        centerId={centerId}
        serviceId={serviceId}
        serviceName={serviceName}
        patientId={patientId}
        onSelectCoupon={(coupon) => {
          setCode(coupon.code)
          validate(coupon.code)
        }}
        disabled={disabled}
      />
    </div>
  )
}
