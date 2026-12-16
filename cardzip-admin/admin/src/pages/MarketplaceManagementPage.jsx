import { useEffect, useState } from 'react'
import { RefreshCw, Search, Store, Trash2 } from 'lucide-react'
import { adminApi } from '../services/api'
import CardzipLoader from '../components/CardzipLoader'
import './MarketplaceManagementPage.css'

const pageSize = 20

export default function MarketplaceManagementPage({ section }) {
  const isCommunity = section === 'community'
  const [items, setItems] = useState([])
  const [status, setStatus] = useState(isCommunity ? 'active' : 'all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({ totalPages: 0, totalItems: 0 })
  const [loading, setLoading] = useState(true)
  const [workingId, setWorkingId] = useState('')
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    const query = new URLSearchParams({ status, page: String(page), limit: String(pageSize) })
    if (search.trim()) query.set('search', search.trim())
    if (!isCommunity) query.set('management', 'true')

    const request = isCommunity
      ? adminApi.communityListings(`?${query.toString()}`)
      : adminApi.shops(`?${query.toString()}`)
    request
      .then((result) => {
        if (!active) return
        setItems(Array.isArray(result.data) ? result.data : [])
        setPagination(result.pagination || { totalPages: 0, totalItems: 0 })
      })
      .catch((requestError) => { if (active) setError(requestError.message || 'Could not load marketplace records.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [isCommunity, page, refreshKey, search, status])

  const removeItem = async (item) => {
    const label = isCommunity ? item.title : item.businessName
    if (!window.confirm(`Permanently remove "${label}" from the active marketplace? Related order and appointment history will be retained.`)) return
    setWorkingId(item._id)
    setError('')
    try {
      if (isCommunity) await adminApi.deleteCommunityListing(item._id)
      else await adminApi.deleteShop(item._id)
      setItems((current) => current.filter((entry) => entry._id !== item._id))
      setPagination((current) => ({ ...current, totalItems: Math.max(0, current.totalItems - 1) }))
    } catch (requestError) {
      setError(requestError.message || 'Could not remove this marketplace record.')
    } finally {
      setWorkingId('')
    }
  }

  return (
    <div className="section-card">
      <div className="marketplace-management-heading">
        <div>
          <h2>{isCommunity ? 'Community products' : 'Businesses and stores'}</h2>
          <p>{isCommunity ? 'Review and remove community marketplace listings.' : 'Manage business and store profiles while retaining their order history.'}</p>
        </div>
        <button type="button" className="btn-secondary" onClick={() => { setLoading(true); setError(''); setRefreshKey((key) => key + 1) }} disabled={loading} aria-label="Refresh">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>
      <div className="marketplace-management-filters">
        <label className="marketplace-management-search"><Search size={16} /><input value={search} onChange={(event) => { setLoading(true); setError(''); setSearch(event.target.value); setPage(1) }} placeholder={isCommunity ? 'Search title, category, seller' : 'Search profiles'} /></label>
        <select value={status} onChange={(event) => { setLoading(true); setError(''); setStatus(event.target.value); setPage(1) }} aria-label="Filter status">
          {isCommunity ? <>
            <option value="active">Active listings</option>
            <option value="removed">Removed listings</option>
            <option value="all">All listings</option>
          </> : <>
            <option value="all">All profile statuses</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </>}
        </select>
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading ? <CardzipLoader label="Loading marketplace records…" /> : items.length === 0 ? (
        <p className="marketplace-management-empty">No matching records found.</p>
      ) : (
        <div className="marketplace-management-list">
          {items.map((item) => (
            <article className="marketplace-management-row" key={item._id}>
              {isCommunity ? (
                <img className="marketplace-management-image" src={item.imageUrl || item.images?.[0] || ''} alt="" />
              ) : (
                <span className="marketplace-management-image marketplace-management-shop-icon"><Store size={20} /></span>
              )}
              <div className="marketplace-management-copy">
                <strong>{isCommunity ? item.title : item.businessName}</strong>
                <span>{isCommunity
                  ? `${item.category || 'General'} · ₦${Number(item.price || 0).toLocaleString('en-NG')} · ${item.seller?.name || item.sellerName || 'Unknown seller'}`
                  : `${item.shopType === 'business' ? 'Business' : 'Store'} · ${item.owner?.name || 'Unknown owner'} · ${item.owner?.email || ''}`}</span>
                <span>{isCommunity ? (item.isActive ? 'Active' : 'Removed') : `${item.status} · ${item.address || ''}`}</span>
              </div>
              {(isCommunity ? item.isActive : !item.isDeleted) && (
                <button type="button" className="marketplace-management-delete" disabled={Boolean(workingId)} onClick={() => void removeItem(item)} aria-label={`Delete ${isCommunity ? 'listing' : 'shop'}`}>
                  <Trash2 size={16} /> {workingId === item._id ? 'Removing…' : 'Delete'}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
      <div className="marketplace-management-pagination">
        <span>{pagination.totalItems || 0} records</span>
        <div>
          <button type="button" className="btn-secondary" disabled={page <= 1 || loading} onClick={() => { setLoading(true); setError(''); setPage((value) => value - 1) }}>Previous</button>
          <span>Page {page} of {Math.max(pagination.totalPages || 1, 1)}</span>
          <button type="button" className="btn-secondary" disabled={page >= (pagination.totalPages || 1) || loading} onClick={() => { setLoading(true); setError(''); setPage((value) => value + 1) }}>Next</button>
        </div>
      </div>
    </div>
  )
}
