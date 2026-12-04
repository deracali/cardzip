import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, CheckCircle2, ChevronDown, FileText, Globe2, ShieldCheck, UploadCloud, X, XCircle } from 'lucide-react'
import { userApi } from '../services/api'
import { mergeGiftCardTrades, subscribeToGiftCardTradeChanges } from '../services/giftCardRealtime'
import CardzipLoader from '../components/CardzipLoader'

const giftCardLogoDomains = {
  amazon: 'amazon.com',
  apple: 'apple.com',
  itunes: 'apple.com',
  googleplay: 'play.google.com',
  google: 'google.com',
  steam: 'steampowered.com',
  xbox: 'xbox.com',
  playstation: 'playstation.com',
  sonyplaystation: 'playstation.com',
  psn: 'playstation.com',
  netflix: 'netflix.com',
  spotify: 'spotify.com',
  sephora: 'sephora.com',
  walmart: 'walmart.com',
  target: 'target.com',
  nike: 'nike.com',
  adidas: 'adidas.com',
  razer: 'razer.com',
  goldrazer: 'razer.com',
  goldrazor: 'razer.com',
  nintendo: 'nintendo.com',
  roblox: 'roblox.com',
  riotgames: 'riotgames.com',
  epicgames: 'epicgames.com',
  twitch: 'twitch.tv',
  disneyplus: 'disneyplus.com',
  disney: 'disney.com',
  footlocker: 'footlocker.com',
}

const getGiftCardLogo = (card) => {
  const brand = card.name.toLowerCase().replace(/[^a-z0-9]/g, '')
  const matchedBrand = Object.keys(giftCardLogoDomains).find((key) => brand.includes(key))
  const domain = matchedBrand ? giftCardLogoDomains[matchedBrand] : null
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : card.logo
}

const normalizeCountryName = (country) => String(country || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .trim()
  .toUpperCase()
  .replace(/[^A-Z0-9]/g, '')

const getGiftCardCountryName = (country) => String(country || '').split('/')[0].trim()

const countryCodes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW EU'.split(' ')
const countryFlagAliases = {
  USA: 'us', US: 'us', USD: 'us', UNITEDSTATES: 'us', UNITEDSTATESOFAMERICA: 'us',
  UK: 'gb', GBP: 'gb', UNITEDKINGDOM: 'gb', GREATBRITAIN: 'gb',
  EUR: 'eu', EU: 'eu', EUROPE: 'eu', EUROPEANUNION: 'eu',
  CANADA: 'ca', CAD: 'ca', AUSTRALIA: 'au', AUD: 'au',
  MEXICO: 'mx', MX: 'mx', MXN: 'mx', SWITZERLAND: 'ch', CHF: 'ch',
  BRAZIL: 'br', BR: 'br', BRL: 'br', NEWZEALAND: 'nz', NZD: 'nz',
  JPY: 'jp', KRW: 'kr', SGD: 'sg', DKK: 'dk', SAR: 'sa', HKD: 'hk',
  ZAR: 'za', NOK: 'no', TWD: 'tw', PLN: 'pl', COP: 'co', CZK: 'cz',
  ILS: 'il', HUF: 'hu', AED: 'ae', CNY: 'cn', INR: 'in', IDR: 'id',
  THB: 'th', PHP: 'ph', TRY: 'tr', RUB: 'ru', NGN: 'ng',
  MYR: 'my', MYS: 'my',
  JAPAN: 'jp', KOREA: 'kr', SOUTHKOREA: 'kr', SINGAPORE: 'sg',
  SWEDEN: 'se', DENMARK: 'dk', SAUDIARABIA: 'sa', HONGKONG: 'hk',
  SOUTHAFRICA: 'za', NORWAY: 'no', TAIWAN: 'tw', POLAND: 'pl',
  COLOMBIA: 'co', CZECHIA: 'cz', ISRAEL: 'il', HUNGARY: 'hu',
  SPAIN: 'es', FRANCE: 'fr', GERMANY: 'de',
  AUSTRIA: 'at', BELGIUM: 'be', FINLAND: 'fi', GREECE: 'gr',
  INDIA: 'in', INDONESIA: 'id', IRELAND: 'ie', ITALY: 'it',
  LUXEMBOURG: 'lu', MALAYSIA: 'my', NETHERLANDS: 'nl',
  PHILIPPINES: 'ph', PORTUGAL: 'pt', ROMANIA: 'ro', SLOVAKIA: 'sk',
  THAILAND: 'th', TURKEY: 'tr', UNITEDARABEMIRATES: 'ae',
}
const countryNameToFlagCode = new Map(Object.entries(countryFlagAliases))
const countryDisplayNames = typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames(['en'], { type: 'region' })
  : null
if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
  countryCodes.forEach((code) => {
    const name = countryDisplayNames.of(code)
    if (name) countryNameToFlagCode.set(normalizeCountryName(name), code.toLowerCase())
  })
}

const getGiftCardCountryLabel = (country) => {
  const baseCountry = getGiftCardCountryName(country)
  const normalized = normalizeCountryName(baseCountry)
  const code = countryNameToFlagCode.get(normalized) || (/^[A-Z]{2}$/.test(normalized) ? normalized.toLowerCase() : '')
  if (code && countryDisplayNames) return countryDisplayNames.of(code.toUpperCase()) || baseCountry
  return baseCountry
}

const getCountryFlag = (country) => {
  const normalized = normalizeCountryName(getGiftCardCountryName(country))
  const code = countryNameToFlagCode.get(normalized) || (/^[A-Z]{2}$/.test(normalized) ? normalized.toLowerCase() : '')
  return code
    ? <img className="gift-card-country-flag" src={`https://flagcdn.com/w80/${code}.png`} alt="" />
    : <Globe2 size={16} aria-hidden="true" />
}

const getGiftCardRateForAmount = (rates = [], country, requestedAmount, requestedCardType) => {
  const countryRates = rates.filter((rate) => (
    getGiftCardCountryName(rate.country).toLowerCase() === String(country || '').trim().toLowerCase()
  ))
  if (!countryRates.length) return null
  const getRateType = (rate) => {
    const category = String(rate.country || '').split('/').slice(1).join('/').toLowerCase()
    if (/\bphysical\b/.test(category)) return 'physical'
    if (/\bcode\b|\bdigital\b/.test(category)) return 'digital'
    if (/\ball\b/.test(category)) return 'all'
    return 'general'
  }
  const preferredType = /physical/i.test(requestedCardType) ? 'physical' : 'digital'
  const preferredRates = countryRates.filter((rate) => getRateType(rate) === preferredType)
  if (!preferredRates.length) return null
  if (!Number.isFinite(requestedAmount) || requestedAmount <= 0) return preferredRates[0]

  const matches = preferredRates.map((rate, index) => {
    const category = String(rate.country || '').split('/').slice(1).join('/')
    const rules = []
    for (const match of category.matchAll(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*~\s*(\d+(?:\.\d+)?)\s*\)/g)) {
      rules.push({ multiple: Number(match[1]), min: Number(match[2]), max: Number(match[3]) })
    }
    for (const match of category.matchAll(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\+\s*\)/g)) {
      rules.push({ multiple: Number(match[1]), min: Number(match[2]), max: Number.POSITIVE_INFINITY })
    }
    for (const match of category.matchAll(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/g)) {
      rules.push({ multiple: 1, min: Number(match[1]), max: Number(match[2]) })
    }
    for (const match of category.matchAll(/fixed\s*\(([^)]*)\)/gi)) {
      for (const value of match[1].matchAll(/\d+(?:\.\d+)?/g)) {
        const amount = Number(value[0])
        rules.push({ multiple: 1, min: amount, max: amount })
      }
    }
    for (const match of category.matchAll(/(?:^|[,;])\s*(\d+(?:\.\d+)?)\s*(?=[,;)]|$)/g)) {
      const value = Number(match[1])
      rules.push({ multiple: 1, min: value, max: value })
    }
    const hasMatchingRule = rules.some(({ multiple, min, max }) => {
      if (requestedAmount < min || requestedAmount > max || multiple <= 0) return false
      return Math.abs((requestedAmount - min) / multiple - Math.round((requestedAmount - min) / multiple)) < 1e-8
    })
    if (rules.length && !hasMatchingRule) return null
    const matchingRules = rules.filter(({ multiple, min, max }) => (
      requestedAmount >= min
      && requestedAmount <= max
      && multiple > 0
      && Math.abs((requestedAmount - min) / multiple - Math.round((requestedAmount - min) / multiple)) < 1e-8
    )).sort((left, right) => (
      right.multiple - left.multiple
      || left.min - right.min
      || (left.max - left.min) - (right.max - right.min)
    ))
    return {
      rate,
      index,
      rule: matchingRules[0],
      hasAmountTier: /\bmultiple\b|\brange\b/i.test(category),
    }
  }).filter(Boolean)

  const tierMatches = matches.filter((match) => match.hasAmountTier)
  const candidates = tierMatches.length ? tierMatches : matches
  const comparePhysicalRules = (left, right) => {
    const leftRule = left.rule
    const rightRule = right.rule
    const leftWidth = leftRule ? leftRule.max - leftRule.min : Number.POSITIVE_INFINITY
    const rightWidth = rightRule ? rightRule.max - rightRule.min : Number.POSITIVE_INFINITY
    const leftBoundary = requestedAmount === leftRule?.max ? 2 : requestedAmount === leftRule?.min ? 0 : 1
    const rightBoundary = requestedAmount === rightRule?.max ? 2 : requestedAmount === rightRule?.min ? 0 : 1

    return (rightRule?.multiple || 0) - (leftRule?.multiple || 0)
      || (leftRule?.min || 0) - (rightRule?.min || 0)
      || rightBoundary - leftBoundary
      || (leftBoundary === 0 ? rightWidth - leftWidth : leftWidth - rightWidth)
      || left.index - right.index
  }
  const compareDigitalRules = (left, right) => (
    (right.rule?.multiple || 0) - (left.rule?.multiple || 0)
    || left.index - right.index
  )
  candidates.sort((left, right) => (
    preferredType === 'physical'
      ? comparePhysicalRules(left, right)
      : preferredType === 'digital' ? compareDigitalRules(left, right) : left.index - right.index
  ))
  return candidates[0]?.rate || null
}

const getGiftCardCountryOptions = (types = []) => {
  const countries = new Map()
  types.forEach((type) => {
    const country = getGiftCardCountryName(type.country)
    const label = getGiftCardCountryLabel(country)
    if (country && !countries.has(label.toLowerCase())) {
      countries.set(label.toLowerCase(), {
        value: country,
        label,
        icon: getCountryFlag(country),
      })
    }
  })
  return [...countries.values()]
}

function GiftCardSelect({ label, value, options, onChange, disabled = false }) {
  const menuRef = useRef(null)
  const searchRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const selectedOption = options.find((option) => option.value === value)
  const filteredOptions = options.filter((option) => (
    `${option.label} ${option.value}`.toLowerCase().includes(search.trim().toLowerCase())
  ))

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
        setSearch('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (open && !window.matchMedia('(max-width: 760px)').matches) searchRef.current?.focus()
  }, [open])

  return (
    <div className="gift-card-select" ref={menuRef}>
      <button
        type="button"
        className={`gift-card-select-button ${open ? 'open' : ''}`}
        aria-label={selectedOption?.label ? `${label}: ${selectedOption.label}` : label}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => {
          if (open) {
            setOpen(false)
            setSearch('')
          } else {
            setOpen(true)
          }
        }}
      >
        <span className="gift-card-select-value">
          {selectedOption?.icon && <span className="gift-card-select-leading">{selectedOption.icon}</span>}
          <span className="gift-card-select-label">{selectedOption?.label || 'No options available'}</span>
        </span>
        <ChevronDown size={16} className="gift-card-select-icon" aria-hidden="true" />
      </button>
      {open && (
        <>
          <button
            type="button"
            className="gift-card-select-backdrop"
            aria-label={`Close ${label.toLowerCase()} selection`}
            onClick={() => {
              setOpen(false)
              setSearch('')
            }}
          />
          <div className="gift-card-select-menu" role="group" aria-label={label}>
          <input
            ref={searchRef}
            type="search"
            className="gift-card-select-search"
            aria-label={`Search ${label.toLowerCase()}`}
            placeholder={`Search ${label.toLowerCase()}...`}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setOpen(false)
                setSearch('')
              }
            }}
          />
          {filteredOptions.length ? filteredOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`gift-card-select-option ${option.value === value ? 'selected' : ''}`}
              aria-label={option.label}
              aria-pressed={option.value === value}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
                setSearch('')
              }}
            >
              {option.icon && <span className="gift-card-select-leading">{option.icon}</span>}
              <span>{option.label}</span>
            </button>
          )) : <span className="gift-card-select-empty">No matching options</span>}
          </div>
        </>
      )}
    </div>
  )
}

export default function GiftCardTradePage({ onNavigate }) {
  const [giftCards, setGiftCards] = useState([])
  const [unavailableLogos, setUnavailableLogos] = useState([])
  const [selectedBrand, setSelectedBrand] = useState('')
  const [region, setRegion] = useState('')
  const [cardType, setCardType] = useState('Physical card')
  const [amount, setAmount] = useState('')
  const [image, setImage] = useState(null)
  const [trades, setTrades] = useState([])
  const [trackerError, setTrackerError] = useState('')
  const [catalogError, setCatalogError] = useState('')
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    userApi.giftCardCatalog('?page=1&limit=100')
      .then((catalog) => {
        if (!active) return
        const cards = catalog.data || []
        setGiftCards(cards)
        setSelectedBrand(cards[0]?._id || '')
        setRegion(getGiftCardCountryName(cards[0]?.types?.[0]?.country || ''))
      })
      .catch((requestError) => { if (active) setCatalogError(requestError.message) })
      .finally(() => { if (active) setCatalogLoading(false) })
    userApi.giftCardTrades('?page=1&limit=2')
      .then((result) => { if (active) setTrades((current) => mergeGiftCardTrades(current, result.data || [], 2)) })
      .catch((requestError) => { if (active) setTrackerError(requestError.message) })
    return () => { active = false }
  }, [])

  useEffect(() => subscribeToGiftCardTradeChanges(
    (trade) => setTrades((current) => mergeGiftCardTrades(current, [trade], 2)),
    () => userApi.giftCardTrades('?page=1&limit=2')
      .then((result) => setTrades((current) => mergeGiftCardTrades(current, result.data || [], 2)))
      .catch((requestError) => setTrackerError(requestError.message)),
  ), [])

  const selectedCard = giftCards.find((card) => card._id === selectedBrand)
  const latestTrade = trades[0] || null
  const parsedAmount = Number(amount)
  const selectedType = getGiftCardRateForAmount(selectedCard?.types, region, parsedAmount, cardType)
  const estimatedPayout = selectedType && Number.isFinite(parsedAmount) && parsedAmount > 0
    ? Math.round(parsedAmount * Number(selectedType.rate) * 100) / 100
    : 0

  const selectBrand = (brandId) => {
    const card = giftCards.find((item) => item._id === brandId)
    setSelectedBrand(brandId)
    setRegion(getGiftCardCountryName(card?.types?.[0]?.country || ''))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Enter a valid card amount.')
      return
    }
    if (!image) {
      setError('Upload a clear image of your gift card before submitting.')
      return
    }
    if (!selectedCard || !selectedType) {
      setError('Select a gift card and region from the available catalog.')
      return
    }
    setSubmitting(true)
    setError('')
    const currency = selectedType.currency
    const body = new FormData()
    body.append('type', `${selectedCard.name} · ${region} · ${cardType}`)
    body.append('amount', String(parsedAmount))
    body.append('currency', currency)
    body.append('catalogCardId', selectedCard._id)
    body.append('region', region)
    body.append('cardType', cardType)
    body.append('ngnAmount', String(estimatedPayout))
    body.append('exchangeRate', String(selectedType.rate))
    body.append('images', image)
    try {
      const result = await userApi.submitGiftCardTrade(body)
      setTrades((current) => mergeGiftCardTrades(current, [result.giftCard], 2))
      setSubmissionResult({ success: true, message: 'Your gift card trade was submitted for review.' })
      setImage(null)
    } catch (requestError) {
      setSubmissionResult({ success: false, message: requestError.message || 'Your trade could not be submitted. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="page-container">
        {/* Breadcrumb & Header */}
        <div className="page-header-row">
          <div>
            <div className="breadcrumb">Home / Gift Cards</div>
            <h1 className="page-title">Good cards. Great returns.</h1>
            <p className="page-subtitle">Trade your gift cards for naira with transparent rates and lightning-fast payouts.</p>
          </div>
          <button type="button" className="btn-secondary-pill" onClick={() => onNavigate?.('/trade-history')}>
            <span>Trade history</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="gift-card-payout-estimate mobile-gift-card-payout-estimate" aria-live="polite">
          <span>Estimated payout</span>
          <strong>₦{estimatedPayout.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
          <small>{selectedType ? `Rate: ₦${Number(selectedType.rate).toLocaleString('en-NG')} per ${selectedType.currency}. Final payout may be adjusted after card review.` : 'Select a card region with an active rate to calculate your payout.'}</small>
        </div>

        {/* Main Content Grid */}
        <div className="trade-grid">
          {/* Left Column: Form Card */}
          <form className="trade-card-main" onSubmit={handleSubmit}>
            <h2 className="card-section-title">Set up your trade</h2>
            <p className="card-section-desc">Get an exact payout estimate before you submit.</p>

            {/* Brand Selector */}
            <label className="field-label">Choose a gift card</label>
            {catalogLoading && <p role="status"><CardzipLoader compact label="Loading available gift cards" /></p>}
            {catalogError && <p className="wallet-notice error" role="alert">{catalogError}</p>}
            {!catalogLoading && !catalogError && giftCards.length === 0 && <p className="wallet-notice error" role="status">No gift cards are currently available. Please try again later.</p>}
            <GiftCardSelect
              label="Gift card"
              value={selectedBrand}
              options={giftCards.map((card) => {
                const logo = getGiftCardLogo(card)
                return {
                  value: card._id,
                  label: card.name,
                  icon: logo && !unavailableLogos.includes(card._id)
                    ? <img src={logo} alt="" onError={() => setUnavailableLogos((current) => current.includes(card._id) ? current : [...current, card._id])} />
                    : <span className="gift-card-select-initials" aria-hidden="true">{card.name.slice(0, 2).toUpperCase()}</span>,
                }
              })}
              onChange={selectBrand}
              disabled={!giftCards.length}
            />

            {/* Selects Row */}
            <div className="form-two-col">
              <div className="form-field">
                <label className="field-label">Card region</label>
                <GiftCardSelect
                  label="Card region"
                  value={region}
                  options={getGiftCardCountryOptions(selectedCard?.types)}
                  onChange={setRegion}
                  disabled={!selectedCard?.types?.length}
                />
              </div>

              <div className="form-field">
                <label className="field-label">Card type</label>
                <div className="gift-card-type-toggle" role="group" aria-label="Gift card type">
                  {['Physical card', 'E-code / Digital'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`gift-card-type-option ${cardType === option ? 'selected' : ''}`}
                      aria-pressed={cardType === option}
                      onClick={() => setCardType(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Amount Field */}
            <div className="form-field">
              <label className="field-label" htmlFor="gift-card-amount">Enter the amount on your gift card</label>
              <div className="gift-card-amount-control">
                <span aria-hidden="true">{selectedType?.currency || '—'}</span>
                <input
                  id="gift-card-amount"
                  type="number"
                  min="1"
                  step="0.01"
                  inputMode="decimal"
                  value={amount}
                  placeholder="e.g. 100"
                  aria-label={`Enter gift card amount in ${selectedType?.currency || 'selected currency'}`}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <span className="field-hint">
                Type the value printed on your card.{' '}
                {selectedType ? <>
                  Estimated payout: <strong>₦{estimatedPayout.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                  <br />Rate: ₦{Number(selectedType.rate).toLocaleString('en-NG')} per {selectedType.currency}. Final payout is confirmed after review.
                </> : 'Select a region with an active rate to calculate your payout.'}
              </span>
            </div>

              <label className="field-label">Upload card & receipt</label>
              <label className="dropzone-box">
                <UploadCloud size={24} className="upload-icon" />
                <p className="dropzone-text">{image ? 'Choose a different card image' : 'Click to choose a card image'}</p>
                <span className="dropzone-sub">JPG, PNG, or WEBP · Up to 10 MB</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(event) => {
                  const selected = event.target.files?.[0]
                  if (selected && selected.size > 10 * 1024 * 1024) {
                    setImage(null)
                    setError('Choose an image no larger than 10 MB.')
                  } else {
                    setImage(selected || null)
                    setError('')
                  }
                }} />
              </label>
              <span className="field-hint">Upload a clear photo so Cardzip staff can review your trade.</span>

              {image && <div className="uploaded-file-row"><div className="file-info"><FileText size={16} className="file-icon" /><span>{image.name} · {(image.size / (1024 * 1024)).toFixed(1)} MB</span></div><Check size={16} className="file-check" /></div>}
              {error && <p className="wallet-notice error" role="alert">{error}</p>}
              <button type="submit" className="btn-emerald-submit" disabled={submitting}>
                <span>{submitting ? 'Submitting…' : 'Submit Trade'}</span>
                <ArrowUpRight size={16} />
              </button>

              <span className="disclaimer-text">By submitting, you confirm card ownership and agree to our trading terms.</span>
          </form>

          {/* Right Column: Rates & Tracker */}
          <div className="sidebar-col">
            {/* Today's Rates */}
            <div className="sidebar-card">
              <div className="sidebar-header">
                <h3 className="sidebar-title">Payout information</h3>
                <span className="sidebar-sub">{selectedType ? `₦${Number(selectedType.rate).toLocaleString('en-NG')} per ${selectedType.currency}` : 'Rate unavailable'}</span>
              </div>

              {selectedCard && getGiftCardLogo(selectedCard) && !unavailableLogos.includes(selectedCard._id) && <img className="selected-gift-card-logo" src={getGiftCardLogo(selectedCard)} alt={`${selectedCard.name} logo`} onError={() => setUnavailableLogos((current) => [...current, selectedCard._id])} />}
              <div className="gift-card-payout-estimate">
                <span>Estimated payout</span>
                <strong>₦{estimatedPayout.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                <small>Final payout may be adjusted after card review.</small>
              </div>
            </div>

            {/* Trade Tracker */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">Your trade tracker</h3>
              <p className="sidebar-sub">Real-time updates, every step of the way.</p>

              {trackerError ? <p className="wallet-notice error" role="alert">{trackerError}</p> : latestTrade ? <div className="tracker-item active-tracker">
                <div className="tracker-top">
                  <span className="tracker-name">{latestTrade.type} · {latestTrade.amount} {latestTrade.currency}</span>
                  <span className={`status-badge-orange ${latestTrade.status}`}>{latestTrade.status.toUpperCase()}</span>
                </div>
                <div className="tracker-meta">
                  <span>#{latestTrade._id} · {new Date(latestTrade.createdAt).toLocaleString()}</span>
                  <span className="tracker-val">{latestTrade.ngnAmount ? `₦${Number(latestTrade.ngnAmount).toLocaleString('en-NG')}` : 'Awaiting review'}</span>
                </div>
                <div className="tracker-progress-bar">
                  <div className="progress-fill" style={{ width: latestTrade.status === 'successful' ? '100%' : latestTrade.status === 'failed' ? '100%' : '55%' }}></div>
                </div>
                <div className="progress-labels">
                  <span>Submitted</span>
                  <span className={latestTrade.status === 'pending' ? 'active-step' : ''}>Reviewing</span>
                  <span>{latestTrade.status === 'failed' ? 'Rejected' : latestTrade.status === 'successful' ? 'Successful' : 'Complete'}</span>
                </div>
              </div> : <p className="sidebar-sub">Your latest trade will appear here after submission.</p>}

              {trades.slice(1, 2).map((trade) => <div className="tracker-item" key={trade._id}>
                <div className="tracker-top">
                  <span className="tracker-name">{trade.type} · {trade.amount} {trade.currency}</span>
                  <span className={`status-badge-orange ${trade.status}`}>{trade.status.toUpperCase()}</span>
                </div>
                <div className="tracker-meta">
                  <span>#{trade._id} · {new Date(trade.createdAt).toLocaleString()}</span>
                  <span className="tracker-val">{trade.ngnAmount ? `₦${Number(trade.ngnAmount).toLocaleString('en-NG')}` : 'Awaiting review'}</span>
                </div>
              </div>)}
            </div>

            {/* Quality Hint Banner */}
            <div className="quality-hint-card">
              <ShieldCheck size={20} className="shield-icon" />
              <div>
                <h4 className="hint-title">A cleaner photo. A faster payout.</h4>
                <p className="hint-text">Keep the card code and receipt legible. Your files are encrypted and only used to verify this trade.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {submissionResult && <div className="payment-choice-backdrop order-result-backdrop">
        <section className="payment-choice-dialog order-result-dialog" role="dialog" aria-modal="true" aria-labelledby="trade-submission-result-title">
          <button type="button" className="bill-payment-close" aria-label="Close trade submission result" onClick={() => setSubmissionResult(null)}><X size={18} /></button>
          <div className={`bill-result-icon ${submissionResult.success ? 'success' : 'failed'}`}>
            {submissionResult.success ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
          </div>
          <h2 id="trade-submission-result-title">{submissionResult.success ? 'Trade submitted' : 'Trade submission failed'}</h2>
          <p>{submissionResult.message}</p>
          <div className="order-result-actions">
            {submissionResult.success ? <>
              <button type="button" className="btn-emerald-submit" onClick={() => onNavigate?.('/trade-history')}>View trade history</button>
              <button type="button" className="btn-secondary-pill" onClick={() => setSubmissionResult(null)}>Close</button>
            </> : <button type="button" className="btn-emerald-submit" onClick={() => setSubmissionResult(null)}>Try again</button>}
          </div>
        </section>
      </div>}

      {/* Dark Footer Strip */}
      <footer className="simple-footer">
        <span>© 2026 Cardzip. All rights reserved.</span>
        <div className="footer-right">
          <a href="#privacy">Privacy policy</a>
          <a href="#terms">Terms of service</a>
          <span className="green-dot-status">● All systems operational</span>
        </div>
      </footer>
    </div>
  )
}
