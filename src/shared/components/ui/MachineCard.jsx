import { useState } from 'react'
import { useCart } from '../../../features/cart/CartContext'
import { useToast } from '../../context/ToastContext'
import { buildEnquiryUrl, buildNotifyUrl } from '../../../features/checkout/whatsapp'

function SpecRow({ label, value }) {
  if (!value) return null
  return (
    <div className="font-ui">
      <dt className="text-[10px] uppercase tracking-widest text-brown-600/70">{label}</dt>
      <dd className="text-sm font-medium text-brown-900">{value}</dd>
    </div>
  )
}

const sentenceCase = (s = '') => s.charAt(0).toUpperCase() + s.slice(1)

export default function MachineCard({ machine, onViewDetails }) {
  const { addItem, openCart } = useCart()
  const { toast } = useToast()
  const [imgErr, setImgErr]     = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem({
      id:             machine.id,
      name:           machine.name,
      type:           'machine',
      price_kes:      machine.price_kes,
      whatsapp_label: machine.whatsapp_label,
      imageUrl:       machine.imageUrl,
    })
    toast({ message: `${machine.name} added to cart` })
    openCart()
  }

  const handleNotify = (e) => {
    e.stopPropagation()
    window.open(buildNotifyUrl(machine.name), '_blank', 'noopener,noreferrer')
  }

  const handleEnquire = (e) => {
    e.stopPropagation()
    window.open(buildEnquiryUrl(machine.name), '_blank', 'noopener,noreferrer')
  }

  const isSoldOut = machine.status === 'sold_out'
  const hasPrice  = machine.price_kes && machine.price_kes > 0

  return (
    <article
      className="card-outer group cursor-pointer"
      onClick={() => onViewDetails?.(machine)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${machine.name}`}
      onKeyDown={(e) => e.key === 'Enter' && onViewDetails?.(machine)}
    >
      <div className="card-inner">
        {/* Image */}
        <div className="relative overflow-hidden rounded-[calc(2rem-6px)] bg-white aspect-[4/3]">
          {!imgLoaded && <div className="absolute inset-0 skeleton" />}
          {machine.imageUrl && !imgErr ? (
            <img
              src={machine.imageUrl}
              alt={machine.name}
              className={`w-full h-full object-contain p-4 mix-blend-multiply transition-all duration-700 ease-spring
                group-hover:scale-105
                ${imgLoaded ? (isSoldOut ? 'opacity-80' : 'opacity-100') : 'opacity-0'}`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgErr(true)}
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-5xl text-brown-200">{machine.name[0]}</span>
            </div>
          )}

          {isSoldOut && (
            <div className="absolute top-3 right-3 bg-brown-900/80 text-cream-50 text-[10px] font-ui font-medium uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm">
              Sold Out
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-body text-2xl font-semibold text-brown-900 leading-tight mb-1">
            {machine.name}
          </h3>
          <p className="font-body italic text-brown-600 text-base mb-4 leading-snug">
            {sentenceCase(machine.tagline)}
          </p>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4 border-t border-cream-200 pt-4">
            <SpecRow label="Pressure" value={machine.bar_pressure} />
            <SpecRow label="Tank"     value={machine.tank_litres} />
            <SpecRow label="Wattage"  value={machine.wattage} />
            <SpecRow label="Size"     value={machine.dimensions_cm} />
          </dl>

          <div className="mb-4">
            {hasPrice ? (
              <span className="font-body text-2xl font-semibold text-brown-900">
                KES {machine.price_kes.toLocaleString()}
              </span>
            ) : (
              <span className="font-ui text-sm text-brown-600 italic">Price on enquiry</span>
            )}
          </div>

          <div className="flex gap-2">
            {isSoldOut ? (
              <button
                onClick={handleNotify}
                className="flex-1 flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-full
                  border border-brown-900/70 text-brown-900 font-ui text-sm font-medium
                  hover:bg-brown-900 hover:text-cream-50 active:scale-[0.98]
                  transition-all duration-300 ease-spring"
              >
                Notify me when back
              </button>
            ) : (
              <button
                onClick={handleAdd}
                className="flex-1 flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-full
                  bg-brown-900 text-cream-50 font-ui text-sm font-medium
                  hover:bg-brown-600 active:scale-[0.98]
                  transition-all duration-300 ease-spring"
              >
                Add to cart
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs">+</span>
              </button>
            )}
            <button
              onClick={handleEnquire}
              className="flex items-center justify-center w-11 min-h-[44px] rounded-full
                border border-brown-400/50 text-brown-600 font-ui text-sm
                hover:border-amber-brand hover:text-amber-brand
                active:scale-[0.98]
                transition-all duration-300 ease-spring"
              aria-label={`Enquire about ${machine.name}`}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 3h12v8H9l-3 2v-2H2V3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <button
            onClick={() => onViewDetails?.(machine)}
            className="mt-2 w-full min-h-[40px] text-center font-ui text-sm text-brown-600 underline-offset-4 hover:underline hover:text-brown-900 transition-colors"
          >
            View full specs →
          </button>
        </div>
      </div>
    </article>
  )
}
