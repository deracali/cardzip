import { useEffect, useMemo, useState } from 'react'
import { CircleDollarSign, Download, Search } from 'lucide-react'
import CardzipLoader from '../components/CardzipLoader'
import { adminApi } from '../services/api'

const sourceLabels = {
  gift_card_trade: 'Gift card profit',
  seller_digital_sale: 'Website / app sale',
  store_order: 'Store order',
  banner_ad: 'Cardzip banner ad',
  push_notification_ad: 'One-time push notification ad',
  community_promotion: 'Cardzip promotion',
  paystack_topup_fee: 'Paystack add-money fee',
  wallet_maintenance_fee: 'Monthly maintenance / stamp duty',
  bill_payment: 'Bill payment',
  bill_vat_fee: 'Electricity / TV bill VAT',
}

const formatNaira = (amount) => new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(Number(amount || 0))

const formatAmount = (amount, currency) => `${Number(amount || 0).toLocaleString()} ${currency || 'NGN'}`

const getCalculation = (transaction) => {
  switch (transaction.referenceType) {
    case 'gift_card_trade':
      return `₦60 × ${formatAmount(transaction.basisAmount, transaction.currency)}`
    case 'seller_digital_sale':
      return `30% of ${formatNaira(transaction.basisAmount)}`
    case 'store_order':
      return `5% of ${formatNaira(transaction.basisAmount)}`
    case 'banner_ad':
    case 'push_notification_ad':
    case 'community_promotion':
      return '100% of ad payment'
    case 'paystack_topup_fee':
      return '₦50 per successful top-up'
    case 'wallet_maintenance_fee':
      return '₦100 monthly charge'
    case 'bill_vat_fee':
      return '₦100 per electricity / TV bill payment'
    case 'bill_payment':
      return `3% of ${formatNaira(transaction.basisAmount)}`
    default:
      return 'Company ledger entry'
  }
}

function exportTransactions(transactions) {
  const columns = ['Date', 'Source', 'Customer', 'Reference', 'Gross inflow (NGN)', 'Company profit (NGN)', 'Calculation']
  const rows = transactions.map((transaction) => [
    new Date(transaction.createdAt).toISOString(),
    sourceLabels[transaction.referenceType] || transaction.referenceType,
    transaction.user?.name || transaction.user?.email || '—',
    transaction.referenceId,
    transaction.currency === 'NGN' && Number(transaction.grossAmount ?? transaction.basisAmount) > 0
      ? Number(transaction.grossAmount ?? transaction.basisAmount)
      : '',
    transaction.profitAmount,
    getCalculation(transaction),
  ])
  const csv = [columns, ...rows]
    .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'cardzip-company-transactions.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export default function CompanyTransactionsPage() {
  const [transactions, setTransactions] = useState([])
  const [stats, setStats] = useState({ transactionCount: 0, grossInflows: 0, companyProfit: 0 })
  const [periods, setPeriods] = useState([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, totalItems: 0 })
  const [search, setSearch] = useState('')
  const [source, setSource] = useState('')
  const [range, setRange] = useState('30')
  const [groupBy, setGroupBy] = useState('month')
  const [loadedQuery, setLoadedQuery] = useState('')
  const [requestError, setRequestError] = useState({ query: '', message: '' })

  const queryString = useMemo(() => {
    const query = new URLSearchParams({ page: String(pagination.page), limit: '20' })
    if (search.trim()) query.set('search', search.trim())
    if (source) query.set('source', source)
    query.set('groupBy', groupBy)
    if (range === 'month') query.set('month', new Date().toISOString().slice(0, 7))
    if (range === 'day' || range === 'week') {
      const from = new Date()
      if (range === 'day') {
        from.setHours(0, 0, 0, 0)
      } else {
        const daysSinceMonday = (from.getDay() + 6) % 7
        from.setDate(from.getDate() - daysSinceMonday)
        from.setHours(0, 0, 0, 0)
      }
      query.set('from', from.toISOString())
      query.set('to', new Date().toISOString())
    }
    if (range === '30' || range === '90') {
      const from = new Date()
      from.setDate(from.getDate() - Number(range))
      query.set('from', from.toISOString())
    }
    return query.toString()
  }, [groupBy, pagination.page, range, search, source])

  const loading = loadedQuery !== queryString
  const error = requestError.query === queryString ? requestError.message : ''

  useEffect(() => {
    let active = true
    adminApi.companyTransactions(`?${queryString}`)
      .then((result) => {
        if (!active) return
        setTransactions(result.data?.transactions || [])
        setStats(result.data?.stats || { transactionCount: 0, grossInflows: 0, companyProfit: 0 })
        setPeriods(result.data?.periods || [])
        setPagination(result.pagination || { page: 1, totalPages: 1, totalItems: 0 })
        setRequestError({ query: queryString, message: '' })
      })
      .catch((requestError) => {
        if (active) setRequestError({ query: queryString, message: requestError.message || 'Could not load company transactions.' })
      })
      .finally(() => {
        if (active) setLoadedQuery(queryString)
      })
    return () => { active = false }
  }, [queryString])

  const updateFilter = (setter, value) => {
    setPagination((current) => ({ ...current, page: 1 }))
    setter(value)
  }

  return (
    <div className="company-transactions-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Company Transaction History</h1>
          <p className="page-subtitle">Track company income from gift cards, ads, website/app sales, Paystack top-ups and monthly wallet fees.</p>
        </div>
        <button type="button" className="btn-secondary" disabled={!transactions.length} onClick={() => exportTransactions(transactions)}>
          <Download size={15} /> Export current page
        </button>
      </div>

      <div className="company-transaction-summary">
        <article className="company-transaction-metric">
          <span>Gross inflows (NGN)</span>
          <strong>{formatNaira(stats.grossInflows)}</strong>
          <small>Recorded NGN sales, ad payments, top-ups and wallet fees</small>
        </article>
        <article className="company-transaction-metric company-transaction-metric-profit">
          <span>Company profit</span>
          <strong>{formatNaira(stats.companyProfit)}</strong>
          <small>Profit recorded for the selected period</small>
        </article>
        <article className="company-transaction-metric">
          <span>Ledger entries</span>
          <strong>{Number(stats.transactionCount || 0).toLocaleString()}</strong>
          <small>Matching successful income records</small>
        </article>
      </div>
      <p className="company-transaction-note">
        Gift-card face values remain in their original currency; profit is calculated as ₦60 per unit. Banner ads, one-time push ads, and community promotions are recorded as company income; website/app sales split 30% to the company and 70% to the seller. Successful Paystack top-ups add ₦50, and wallet maintenance is ₦100 monthly from January 2027 when the wallet has at least ₦100.
      </p>

      <section className="section-card company-transaction-periods">
        <div className="company-transaction-period-heading">
          <div><h2>Income by period</h2><p>View ledger totals grouped by calendar day, week, or month.</p></div>
          <label>Group by
            <select className="type-select" aria-label="Group company income by period" value={groupBy} onChange={(event) => updateFilter(setGroupBy, event.target.value)}>
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month">Month</option>
            </select>
          </label>
        </div>
        <div className="table-responsive">
          <table className="company-transaction-table company-transaction-period-table">
            <thead><tr><th>{groupBy === 'day' ? 'Day' : groupBy === 'week' ? 'Week starting (UTC)' : 'Month'}</th><th>Ledger entries</th><th>Gross inflow</th><th>Company profit</th></tr></thead>
            <tbody>
              {periods.map((period) => {
                const start = new Date(period.startAt)
                const label = groupBy === 'month'
                  ? start.toLocaleDateString('en-NG', { month: 'long', year: 'numeric', timeZone: 'UTC' })
                  : start.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
                return <tr key={period.startAt}>
                  <td>{groupBy === 'week' ? `Week of ${label}` : label}</td>
                  <td>{Number(period.transactionCount || 0).toLocaleString()}</td>
                  <td>{formatNaira(period.grossInflows)}</td>
                  <td className="font-bold text-emerald">{formatNaira(period.companyProfit)}</td>
                </tr>
              })}
              {!periods.length && <tr><td colSpan="4" className="trade-history-empty">No company income is recorded for this period.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-card company-transaction-card">
        <div className="company-transaction-toolbar">
          <label className="search-box-sm company-transaction-search">
            <Search size={14} />
            <input type="search" placeholder="Search reference, customer or description..." value={search} onChange={(event) => updateFilter(setSearch, event.target.value)} />
          </label>
          <div className="company-transaction-controls">
            <select className="type-select" aria-label="Filter by transaction source" value={source} onChange={(event) => updateFilter(setSource, event.target.value)}>
              <option value="">All income sources</option>
              {Object.entries(sourceLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <select className="type-select" aria-label="Filter by date" value={range} onChange={(event) => updateFilter(setRange, event.target.value)}>
              <option value="day">Today</option>
              <option value="week">This week</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="month">This month</option>
              <option value="all">All time</option>
            </select>
          </div>
        </div>

        {error && <p className="wallet-notice error" role="alert">{error}</p>}
        {loading && <p><CardzipLoader compact label="Loading company transactions" /></p>}
        <div className="table-responsive">
          <table className="company-transaction-table">
            <thead>
              <tr><th>Date</th><th>Income source</th><th>Customer</th><th>Reference</th><th>Gross inflow</th><th>Company profit</th><th>Calculation</th></tr>
            </thead>
            <tbody>
              {!loading && transactions.map((transaction) => (
                <tr key={`${transaction.referenceType}:${transaction.referenceId}`}>
                  <td>{new Date(transaction.createdAt).toLocaleString()}</td>
                  <td>
                    <span className="company-transaction-source"><CircleDollarSign size={14} />{sourceLabels[transaction.referenceType] || transaction.referenceType}</span>
                    {transaction.description && <small className="company-transaction-description">{transaction.description}</small>}
                    {Number(transaction.reversedAmount || 0) > 0 && <small className="company-transaction-reversed">Partially or fully reversed</small>}
                  </td>
                  <td>{transaction.user?.name || transaction.user?.email || '—'}</td>
                  <td className="font-mono">{transaction.referenceId}</td>
                  <td>{transaction.currency === 'NGN' && Number(transaction.grossAmount ?? transaction.basisAmount) > 0
                    ? formatNaira(transaction.grossAmount ?? transaction.basisAmount)
                    : '—'}</td>
                  <td className="font-bold text-emerald">{formatNaira(transaction.profitAmount)}</td>
                  <td>{getCalculation(transaction)}</td>
                </tr>
              ))}
              {!loading && transactions.length === 0 && <tr><td colSpan="7" className="trade-history-empty">No company transactions match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="trade-history-footer">
          <span>Page {pagination.page} of {pagination.totalPages} · {pagination.totalItems} transactions</span>
          <div className="pagination-controls">
            <button type="button" disabled={loading || pagination.page <= 1} onClick={() => setPagination((current) => ({ ...current, page: current.page - 1 }))}>Previous</button>
            <button type="button" disabled={loading || pagination.page >= pagination.totalPages} onClick={() => setPagination((current) => ({ ...current, page: current.page + 1 }))}>Next</button>
          </div>
        </div>
      </section>
    </div>
  )
}
