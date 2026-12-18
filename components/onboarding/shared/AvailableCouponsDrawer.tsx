'use client'

import React, { useState } from 'react'
import { useLazyQuery } from '@apollo/client'
import { Loader, X } from 'lucide-react'
import { GET_AVAILABLE_COUPONS } from '@/gql/queries'
import { Button } from '@/components/ui-atoms'

interface CouponOption {
  _id: string
  code: string
  campaign: {
    _id: string
    name: string
    description?: string
    mechanism: string
    benefit: any
    communication?: {
      preApplicationMessage?: string
      postApplicationMessage?: string
    }
    termsAndConditions?: string
  }
}

interface AvailableCouponsDrawerProps {
  centerId?: string
  serviceId?: string
  serviceName?: string
  patientId?: string
  isOpen: boolean
  onClose: () => void
  onSelectCoupon: (coupon: CouponOption) => void
  disabled?: boolean
}

export default function AvailableCouponsDrawer({
  centerId,
  serviceId,
  serviceName,
  patientId,
  isOpen,
  onClose,
  onSelectCoupon,
  disabled = false,
}: AvailableCouponsDrawerProps) {
  const [availableCoupons, setAvailableCoupons] = useState<CouponOption[]>([])
  const [loading, setLoading] = useState(false)
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null)
  const [runQuery] = useLazyQuery(GET_AVAILABLE_COUPONS, {
    fetchPolicy: 'network-only',
  })

  // Auto-fetch coupons when drawer opens
  React.useEffect(() => {
    if (isOpen && centerId && patientId) {
      loadCoupons()
    }
  }, [isOpen, centerId, patientId])

  const loadCoupons = async () => {
    if (!centerId || !patientId) {
      console.warn('Missing required fields for coupon fetch', {
        centerId,
        patientId,
      })
      return
    }
    setLoading(true)

    try {
      const variables = {
        input: {
          patientId,
          centerId,
          ...(serviceId && { serviceId }),
        },
      }
      console.log('Fetching available coupons with:', variables)

      const { data, error } = await runQuery({
        variables,
      })

      if (error) {
        console.error('GraphQL error fetching coupons:', error)
        setAvailableCoupons([])
        return
      }

      const coupons = data?.getAvailableCoupons || []
      console.log('Received coupons:', coupons)
      setAvailableCoupons(coupons)
    } catch (error) {
      console.error('Failed to load available coupons:', error)
      setAvailableCoupons([])
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex flex-col'>
      {/* Overlay */}
      <div className='flex-1 bg-black/50' onClick={onClose} />

      {/* Bottom Drawer */}
      <div className='bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto'>
        {/* Header */}
        <div className='sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between rounded-t-2xl'>
          <h2 className='text-lg font-semibold text-gray-900'>
            Available Coupons
          </h2>
          <button
            onClick={onClose}
            className='p-1 hover:bg-gray-100 rounded-lg'
            aria-label='Close'
          >
            <X className='w-5 h-5 text-gray-500' />
          </button>
        </div>

        {/* Content */}
        <div className='p-4'>
          {loading ? (
            <div className='flex items-center justify-center py-8'>
              <Loader className='w-6 h-6 text-gray-400 animate-spin' />
            </div>
          ) : availableCoupons.length === 0 ? (
            <p className='text-sm text-gray-500 text-center py-6'>
              No coupons available for you right now
            </p>
          ) : (
            <div className='space-y-3'>
              {availableCoupons.map((coupon) => (
                <CouponCard
                  key={coupon._id}
                  coupon={coupon}
                  serviceName={serviceName}
                  isExpanded={expandedCouponId === coupon._id}
                  onExpandToggle={() =>
                    setExpandedCouponId(
                      expandedCouponId === coupon._id ? null : coupon._id,
                    )
                  }
                  onSelect={() => {
                    onSelectCoupon(coupon)
                    onClose()
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function substituteVariables(
  text: string,
  rawBenefit: any,
  serviceName?: string,
  mechanism?: string,
): string {
  if (!text) return text

  // Referral campaigns: the patient applying the code gets the referee side
  const benefit = rawBenefit?.refereeBenefit ?? rawBenefit
  const isCredit = mechanism === 'FUTURE_CREDIT'

  let result = text

  // Extract percentage value - handle both percentBps and percentage
  let percentage = 0
  if (benefit?.percentBps) {
    percentage = benefit.percentBps > 100 ? Math.round(benefit.percentBps / 100) : benefit.percentBps
  } else if (benefit?.percentage) {
    percentage = typeof benefit.percentage === 'string' ? parseInt(benefit.percentage, 10) : benefit.percentage
  }

  if (percentage && percentage !== 0) {
    result = result.replace(/{discount_percentage}/g, `${percentage}%`)
  }

  // Extract max discount amount
  const maxDiscount = benefit?.maxDiscountPaise || benefit?.capPaise || 0
  if (maxDiscount && maxDiscount > 0) {
    result = result.replace(
      /{max_discount_amount}/g,
      `${Math.round(maxDiscount / 100)}`,
    )
  }

  // Extract flat discount amount
  const amount = benefit?.amountPaise || benefit?.flatAmountPaise || 0
  if (amount && amount > 0 && !isCredit) {
    result = result.replace(/{discount_amount}/g, `${Math.round(amount / 100)}`)
  }

  // Extract fixed promotional price
  const fixedPrice = benefit?.fixedPricePaise || benefit?.pricePaise || 0
  if (fixedPrice && fixedPrice > 0) {
    result = result.replace(/{fixed_price}/g, `₹${Math.round(fixedPrice / 100)}`)
  }

  // Always substitute these generic variables
  result = result.replace(
    /{service_name}/g,
    serviceName || 'your selected service',
  )
  // Credit / sessions campaigns (credit amount is `amountPaise` on FUTURE_CREDIT)
  const creditAmount = isCredit && amount ? Math.round(amount / 100) : undefined
  if (creditAmount !== undefined) {
    result = result.replace(/{credit_amount}/g, `${creditAmount}`)
  }
  if (benefit?.validDays) {
    result = result.replace(/{credit_valid_days}/g, `${benefit.validDays}`)
  }
  const sessionCount = benefit?.sessionCount ?? benefit?.freeSessionCount
  if (sessionCount) {
    result = result
      .replace(/{session_count}/g, `${sessionCount}`)
      .replace(/{bonus_session_count}/g, `${sessionCount}`)
      .replace(/{free_session_count}/g, `${sessionCount}`)
  }
  // Dual-sided referral: what the referrer earns (the referee side was unwrapped above)
  const referrer = rawBenefit?.referrerBenefit
  if (referrer?.amountPaise) {
    result = result.replace(
      /{referrer_credit_amount}/g,
      `${Math.round(referrer.amountPaise / 100)}`,
    )
    result = result.replace(
      /{referrer_credit_valid_days}/g,
      `${referrer.validDays ?? 365}`,
    )
  }
  if (rawBenefit?.refereeBenefit) {
    result = result.replace(/{referrer_name}/g, 'your friend')
  }
  // What the patient stands to get (before applying)
  const expected =
    creditAmount ??
    (amount ? Math.round(amount / 100) : undefined) ??
    (fixedPrice ? Math.round(fixedPrice / 100) : undefined)
  if (expected !== undefined) {
    result = result.replace(/{actual_discount}/g, `${expected}`)
  }

  // Never show raw placeholders to a patient
  return result
    .replace(/\{[a-z_]+\}/gi, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([.,!?])/g, '$1')
    .trim()
}

function CouponCard({
  coupon,
  serviceName,
  isExpanded,
  onExpandToggle,
  onSelect,
}: {
  coupon: CouponOption
  serviceName?: string
  isExpanded: boolean
  onExpandToggle: () => void
  onSelect: () => void
}) {
  return (
    <div className='border border-gray-200 rounded-lg overflow-hidden'>
      {/* Summary */}
      <div className='p-3 flex items-center justify-between gap-2'>
        <div className='text-left min-w-0 flex-1'>
          <p className='text-sm font-medium text-gray-900'>{coupon.code}</p>
          <p className='text-xs text-gray-500 mt-0.5'>{coupon.campaign.name}</p>
        </div>
        <button
          onClick={onExpandToggle}
          className='text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors'
        >
          {isExpanded ? 'Hide' : 'See Details'}
        </button>
        <Button onClick={onSelect} variant='primary' size='sm'>
          Select
        </Button>
      </div>

      {/* Details */}
      {isExpanded && (
        <div className='border-t border-gray-200 p-3 bg-gray-50 space-y-3'>
          {coupon.campaign.description && (
            <div>
              <p className='text-xs font-medium text-gray-700 mb-1'>
                Description
              </p>
              <p className='text-xs text-gray-600'>
                {coupon.campaign.description}
              </p>
            </div>
          )}

          {coupon.campaign.communication?.preApplicationMessage && (
            <div>
              <p className='text-xs font-medium text-gray-700 mb-1'>
                Offer Details
              </p>
              <p className='text-xs text-gray-600'>
                {substituteVariables(
                  coupon.campaign.communication.preApplicationMessage,
                  coupon.campaign.benefit,
                  serviceName,
                  coupon.campaign.mechanism,
                )}
              </p>
            </div>
          )}

          {coupon.campaign.termsAndConditions && (
            <div>
              <p className='text-xs font-medium text-gray-700 mb-1'>
                Terms & Conditions
              </p>
              <p className='text-xs text-gray-600 whitespace-pre-wrap'>
                {coupon.campaign.termsAndConditions}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
