import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Megaphone, Upload } from 'lucide-react'
import { userApi } from '../services/api'
import CardzipLoader from '../components/CardzipLoader'
import AdDateTimePicker from '../components/AdDateTimePicker'
import '../components/AdDateTimePicker.css'
import './AdvertisePage.css'

const formatNaira = (amount) => new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
}).format(Number(amount || 0))

const formatDate = (value) => new Intl.DateTimeFormat('en-NG', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date(value))

export default function AdvertisePage({ onNavigate, showCampaignsOnly = false }) {
  const [placements, setPlacements] = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [pushCampaigns, setPushCampaigns] = useState([])
  const [pushAdFee, setPushAdFee] = useState(0)
  const [campaignType, setCampaignType] = useState('banner')
  const [placementKey, setPlacementKey] = useState('')
  const [months, setMonths] = useState(1)
  const [title, setTitle] = useState('')
  const [copy, setCopy] = useState('')
  const [destinationUrl, setDestinationUrl] = useState('')
  const [pushTitle, setPushTitle] = useState('')
  const [pushBody, setPushBody] = useState('')
  const [pushDestinationUrl, setPushDestinationUrl] = useState('')
  const [pushRequestedSendAt, setPushRequestedSendAt] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('paystack')
  const [walletBalance, setWalletBalance] = useState(0)
  const [pendingBannerCampaignId, setPendingBannerCampaignId] = useState('')
  const [pendingPushCampaignId, setPendingPushCampaignId] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([
      showCampaignsOnly ? Promise.resolve({ data: [] }) : userApi.adPlacements(),
      userApi.myAdCampaigns('?page=1&limit=20'),
      userApi.pushAdPricing(),
      userApi.myPushAdCampaigns('?page=1&limit=20'),
      showCampaignsOnly ? Promise.resolve({ data: null }) : userApi.wallet(),
    ]).then(([placementResult, campaignResult, priceResult, pushCampaignResult, walletResult]) => {
      if (!active) return
      const nextPlacements = placementResult.data || []
      setPlacements(nextPlacements)
      setPlacementKey(nextPlacements[0]?.key || '')
      setCampaigns(campaignResult.data || [])
      setPushAdFee(Number(priceResult.data?.fee) || 0)
      setPushCampaigns(pushCampaignResult.data || [])
      setWalletBalance(Number(walletResult.data?.balance) || 0)
    }).catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [showCampaignsOnly])

  const placement = placements.find((item) => item.key === placementKey)
  const price = useMemo(
    () => Number(placement?.durationPrices?.find((item) => Number(item.months) === months)?.price || 0),
    [months, placement],
  )

  const uploadImage = async (file) => {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const result = await userApi.uploadAdCreative(file)
      setImageUrl(result.data.url)
    } catch (requestError) {
      setError(requestError.message || 'Could not upload your banner.')
    } finally {
      setUploading(false)
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!imageUrl || submitting) return
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      let campaignId = pendingBannerCampaignId
      if (!campaignId) {
        const reservation = await userApi.createAdCampaign({
          placementKey,
          months,
          title,
          copy,
          imageUrl,
          destinationUrl,
        })
        campaignId = reservation.data.campaignId
        setPendingBannerCampaignId(campaignId)
      }
      if (paymentMethod === 'wallet') {
        const result = await userApi.payBannerAdWithWallet(campaignId)
        setWalletBalance(Number(result.data.balance) || 0)
        setCampaigns((current) => [result.data.campaign, ...current.filter((item) => item._id !== result.data.campaign._id)])
        setPendingBannerCampaignId('')
        setNotice('Payment complete. Your banner campaign is waiting for Cardzip review.')
        setImageUrl('')
        setTitle('')
        setCopy('')
        return
      }
      const payment = await userApi.initializeBannerPayment(campaignId)
      sessionStorage.setItem('cardzip-payment-purpose', 'banner_ad')
      window.location.assign(payment.data.authorizationUrl)
    } catch (requestError) {
      setError(requestError.message || 'Could not start your advertisement checkout.')
    } finally {
      setSubmitting(false)
    }
  }

  const submitPushAd = async (event) => {
    event.preventDefault()
    if (submitting) return
    const requestedSendAt = new Date(pushRequestedSendAt)
    if (!pushRequestedSendAt || !Number.isFinite(requestedSendAt.getTime()) || requestedSendAt <= new Date()) {
      setError('Choose a valid future send date and time.')
      return
    }
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      let campaignId = pendingPushCampaignId
      if (!campaignId) {
        const request = await userApi.createPushAdCampaign({
          title: pushTitle,
          body: pushBody,
          destinationUrl: pushDestinationUrl,
          requestedSendAt: requestedSendAt.toISOString(),
        })
        campaignId = request.data.campaignId
        setPendingPushCampaignId(campaignId)
      }
      if (paymentMethod === 'wallet') {
        const result = await userApi.payPushAdWithWallet(campaignId)
        setWalletBalance(Number(result.data.balance) || 0)
        setPushCampaigns((current) => [result.data.campaign, ...current.filter((item) => item._id !== result.data.campaign._id)])
        setPendingPushCampaignId('')
        setNotice('Payment complete. Your push notification request is waiting for Cardzip review.')
        setPushTitle('')
        setPushBody('')
        setPushDestinationUrl('')
        setPushRequestedSendAt('')
        return
      }
      const payment = await userApi.initializePushAdPayment(campaignId)
      sessionStorage.setItem('cardzip-payment-purpose', 'push_notification_ad')
      window.location.assign(payment.data.authorizationUrl)
    } catch (requestError) {
      setError(requestError.message || 'Could not start your one-time push advertisement checkout.')
    } finally {
      setSubmitting(false)
    }
  }

  const paymentMethodPicker = (amount) => (
    <fieldset className="advertise-payment-picker">
      <legend>Choose payment method</legend>
      <div>
        <button type="button" className={paymentMethod === 'paystack' ? 'selected' : ''} aria-pressed={paymentMethod === 'paystack'} onClick={() => setPaymentMethod('paystack')}>
          <strong>Paystack</strong><small>Pay securely by card or bank</small>
        </button>
        <button type="button" className={paymentMethod === 'wallet' ? 'selected' : ''} aria-pressed={paymentMethod === 'wallet'} onClick={() => setPaymentMethod('wallet')}>
          <strong>Cardzip wallet</strong><small>Balance: {formatNaira(walletBalance)}{walletBalance < amount ? ' · Not enough funds' : ''}</small>
        </button>
      </div>
      {paymentMethod === 'wallet' && walletBalance < amount && <small className="advertise-wallet-insufficient">Add funds to your wallet before paying.</small>}
      <button type="button" className="advertise-wallet-refresh" onClick={async () => {
        try {
          const result = await userApi.wallet()
          setWalletBalance(Number(result.data?.balance) || 0)
          setError('')
        } catch (requestError) {
          setError(requestError.message || 'Could not refresh your wallet balance.')
        }
      }}>Refresh wallet balance</button>
    </fieldset>
  )

  return (
    <main className="advertise-page">
      <div className="advertise-shell">
        <button type="button" className="advertise-back" onClick={() => onNavigate?.('/shop')}><ArrowLeft size={15} /> Back to market</button>
        <header className="advertise-heading">
          <span className="advertise-eyebrow"><Megaphone size={14} /> CARDZIP ADVERTISING</span>
          <h1>{showCampaignsOnly ? 'Your campaigns' : 'Put your business in the spotlight.'}</h1>
          <p>{showCampaignsOnly ? 'Track payment, review, and scheduled run dates for your Cardzip campaigns.' : 'Choose a premium website or app placement, upload your creative, and reach customers across Cardzip.'}</p>
        </header>

        {loading ? <p className="advertise-state" role="status"><CardzipLoader compact label="Loading advertising options" /></p> : (
          <div className={`advertise-layout${showCampaignsOnly ? ' campaigns-only' : ''}`}>
            {!showCampaignsOnly && <div className="advertise-type-switch" role="tablist" aria-label="Advertisement type">
              <button type="button" role="tab" aria-selected={campaignType === 'banner'} className={campaignType === 'banner' ? 'selected' : ''} onClick={() => setCampaignType('banner')}>Banner campaign</button>
              <button type="button" role="tab" aria-selected={campaignType === 'push'} className={campaignType === 'push' ? 'selected' : ''} onClick={() => setCampaignType('push')}>One-time push notification</button>
            </div>}
            {!showCampaignsOnly && campaignType === 'banner' && <form className="advertise-form" onSubmit={submit}>
              <div className="advertise-form-title"><span><Megaphone size={18} /></span><div><strong>Build your campaign</strong><small>Your banner goes live after payment and creative approval.</small></div></div>
              <fieldset className="advertise-placement-picker">
                <legend>Choose where your ad appears</legend>
                {placements.length === 0 ? <p>No ad locations are configured yet. Please check back shortly.</p> : placements.map((item) => (
                  <button type="button" key={item.key} className={`advertise-placement-option${placementKey === item.key ? ' selected' : ''}`} onClick={() => { setPlacementKey(item.key); setMonths(1) }}>
                    <span className="advertise-placement-option-top"><strong>{item.name}</strong><small>{item.platform === 'app' ? 'MOBILE APP' : 'WEBSITE'}</small></span>
                    <span>{item.location}</span>
                    <small>{item.active ? 'Placement open' : 'Placement setup in progress'}</small>
                  </button>
                ))}
              </fieldset>
              {placement && <div className="advertise-placement-details"><strong>{placement.location}</strong><span>{placement.description}</span><span><CalendarDays size={14} /> Next start: {formatDate(placement.nextAvailableAt)}</span></div>}
              <div className="advertise-duration-options" role="group" aria-label="Campaign duration">
                {[1, 12].map((duration) => {
                  const configuredPrice = placement?.durationPrices?.find((item) => Number(item.months) === duration)?.price
                  return <button type="button" key={duration} className={months === duration ? 'selected' : ''} onClick={() => setMonths(duration)}><span>{duration} {duration === 1 ? 'month' : 'months'}</span><strong>{configuredPrice > 0 ? formatNaira(configuredPrice) : 'Price being set'}</strong></button>
                })}
              </div>
              <label>Ad headline<input required minLength={3} maxLength={90} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="A short, memorable headline" /></label>
              <label>Ad description<textarea required minLength={8} maxLength={220} rows={3} value={copy} onChange={(event) => setCopy(event.target.value)} placeholder="Tell customers what makes your offer worth a look." /></label>
              <label>Destination link <span>Optional</span><input type="url" maxLength={2048} value={destinationUrl} onChange={(event) => setDestinationUrl(event.target.value)} placeholder="https://your-business.com" /></label>
              <label className="advertise-upload"><span><Upload size={16} /> Banner image <b>JPEG, PNG or WebP · up to 8 MB</b></span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void uploadImage(event.target.files?.[0])} /><small>{uploading ? 'Uploading image securely…' : imageUrl ? 'Image uploaded. You can choose another to replace it.' : 'Use a clear, high-quality image that matches your selected placement.'}</small></label>
              {imageUrl && <img className="advertise-image-preview" src={imageUrl} alt="Advertisement preview" />}
              {price > 0 && <div className="advertise-total"><span>Total due · {paymentMethod === 'wallet' ? 'Cardzip wallet' : 'Paystack'}</span><strong>{formatNaira(price)}</strong></div>}
              {price > 0 && paymentMethodPicker(price)}
              {placement && (!placement.active || price < 1) && <p className="advertise-setup-note" role="status">This ad location is shown so you can plan your campaign. Cardzip is setting up availability and pricing before checkout opens.</p>}
              {error && <p className="advertise-error" role="alert">{error}</p>}
              {notice && <p className="advertise-success" role="status">{notice}</p>}
              <button className="advertise-submit" type="submit" disabled={submitting || uploading || !imageUrl || !placementKey || !placement?.active || price < 1 || (paymentMethod === 'wallet' && walletBalance < price)}>{submitting ? 'Processing payment…' : <>Pay with {paymentMethod === 'wallet' ? 'wallet' : 'Paystack'} <ArrowRight size={16} /></>}</button>
              <small className="advertise-footnote">Your selected dates are reserved after payment. All creative is reviewed before it can appear. Your campaign is scheduled to the next available start date.</small>
            </form>}
            {!showCampaignsOnly && campaignType === 'push' && <form className="advertise-form advertise-push-form" onSubmit={submitPushAd}>
              <div className="advertise-form-title"><span><Megaphone size={18} /></span><div><strong>One-time push notification</strong><small>Pay once, then Cardzip reviews and schedules your message.</small></div></div>
              <label>Notification title<input required minLength={3} maxLength={80} value={pushTitle} onChange={(event) => setPushTitle(event.target.value)} placeholder="A short headline for the notification" /></label>
              <label>Notification message<textarea required minLength={8} maxLength={500} rows={4} value={pushBody} onChange={(event) => setPushBody(event.target.value)} placeholder="Write the message you want Cardzip users to receive." /></label>
              <label>Optional destination link<input type="url" maxLength={2048} value={pushDestinationUrl} onChange={(event) => setPushDestinationUrl(event.target.value)} placeholder="https://your-business.com" /></label>
              <AdDateTimePicker value={pushRequestedSendAt} onChange={setPushRequestedSendAt} />
              <div className="advertise-push-notice">Your requested time is subject to admin approval. The notification is sent to users with valid push devices; delivery totals will appear in your campaign status.</div>
              {pushAdFee > 0
                ? <div className="advertise-total"><span>One-time fee · {paymentMethod === 'wallet' ? 'Cardzip wallet' : 'Paystack'}</span><strong>{formatNaira(pushAdFee)}</strong></div>
                : <p className="advertise-setup-note">One-time push advertising is temporarily unavailable while Cardzip configures its fee.</p>}
                {pushAdFee > 0 && paymentMethodPicker(pushAdFee)}
              {error && <p className="advertise-error" role="alert">{error}</p>}
                {notice && <p className="advertise-success" role="status">{notice}</p>}
                <button className="advertise-submit" type="submit" disabled={submitting || pushAdFee < 1 || !pushRequestedSendAt || (paymentMethod === 'wallet' && walletBalance < pushAdFee)}>{submitting ? 'Processing payment…' : <>Pay with {paymentMethod === 'wallet' ? 'wallet' : 'Paystack'} <ArrowRight size={16} /></>}</button>
              <small className="advertise-footnote">After successful payment, your request goes to Cardzip for review. Approval schedules the push; rejected requests display the admin review note.</small>
            </form>}
            <section className="advertise-campaigns">
              <div className="advertise-campaigns-heading"><div><span>CAMPAIGN ACTIVITY</span><h2>Your advertisements</h2></div>{!showCampaignsOnly && <button type="button" onClick={() => onNavigate?.('/my-adverts')}>View all <ArrowRight size={14} /></button>}</div>
              {campaigns.length === 0 ? <div className="advertise-empty"><CheckCircle2 size={21} /><strong>No campaigns yet</strong><span>Your paid campaigns and scheduled run dates will appear here.</span></div> : campaigns.map((campaign) => {
                const displayStatus = campaign.displayStatus || campaign.status
                return (
                  <article className="advertise-campaign-card" key={campaign._id}>
                    {campaign.imageUrl && <img src={campaign.imageUrl} alt="" />}
                    <div><span className={`advertise-status ${displayStatus}`}>{displayStatus === 'expired' ? 'Expired' : displayStatus.replaceAll('_', ' ')}</span><h3>{campaign.title}</h3><p>{campaign.placementName} · {campaign.months} {campaign.months === 1 ? 'month' : 'months'}</p><small>Scheduled {formatDate(campaign.startAt)} – {formatDate(campaign.endAt)}</small><small className="advertise-performance">Analytics: {campaign.impressions || 0} unique impressions · {campaign.clicks || 0} unique clicks · {campaign.clickThroughRate || 0}% CTR</small>{campaign.reviewNote && <small className="advertise-review-note">{campaign.reviewNote}</small>}{campaign.status === 'rejected' && <small className="advertise-review-note">Refund {campaign.refundStatus === 'completed' ? 'completed' : campaign.refundStatus === 'pending' ? 'requested and processing' : campaign.refundStatus === 'failed' ? `needs attention: ${campaign.refundFailureReason || 'contact Cardzip support'}` : 'status unavailable; contact Cardzip support'}{campaign.refundReference ? ` · Reference ${campaign.refundReference}` : ''}</small>}</div>
                  </article>
                )
              })}
              {!showCampaignsOnly && error && <p className="advertise-error" role="alert">{error}</p>}
              {showCampaignsOnly && error && <p className="advertise-error" role="alert">{error}</p>}
            </section>
            {(showCampaignsOnly || pushCampaigns.length > 0) && <section className="advertise-campaigns">
              <div className="advertise-campaigns-heading"><div><span>ONE-TIME PUSH ACTIVITY</span><h2>Your push advertisements</h2></div></div>
              {pushCampaigns.length === 0
                ? <div className="advertise-empty"><CheckCircle2 size={21} /><strong>No push campaigns yet</strong><span>Paid requests, review decisions, schedules, and delivery totals will appear here.</span></div>
                : pushCampaigns.map((campaign) => (
                  <article className="advertise-push-campaign" key={campaign._id}>
                    <div className="advertise-push-campaign-heading"><strong>{campaign.title}</strong><span className={`advertise-status ${campaign.status}`}>{campaign.status.replaceAll('_', ' ')}</span></div>
                    <p>{campaign.body}</p>
                    <small>Requested {formatDate(campaign.requestedSendAt)} · Fee {formatNaira(campaign.amount)}</small>
                    {campaign.scheduledAt && <small>Scheduled {formatDate(campaign.scheduledAt)}</small>}
                    {campaign.sentAt && <small>Processed {formatDate(campaign.sentAt)} · {campaign.accepted || 0} accepted by Expo / {campaign.failed || 0} failed · {campaign.devices || 0} unique devices</small>}
                    {campaign.reviewNote && <small className="advertise-review-note">{campaign.reviewNote}</small>}
                    {campaign.status === 'rejected' && <small className="advertise-review-note">
                      Refund {campaign.refundStatus === 'completed'
                        ? 'completed'
                        : campaign.refundStatus === 'pending'
                          ? 'requested from Paystack and processing'
                          : campaign.refundStatus === 'failed'
                            ? `needs attention: ${campaign.refundFailureReason || 'contact Cardzip support'}`
                            : 'status unavailable; contact Cardzip support'}
                      {campaign.refundReference ? ` · Reference ${campaign.refundReference}` : ''}
                    </small>}
                  </article>
                ))}
            </section>}
          </div>
        )}
      </div>
    </main>
  )
}

export function MyAdvertsPage(props) {
  return <AdvertisePage {...props} showCampaignsOnly />
}
