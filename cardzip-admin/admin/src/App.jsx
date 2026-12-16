import { lazy, Suspense, useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

const Overview = lazy(() => import('./pages/Overview'))
const UsersPage = lazy(() => import('./pages/UsersPage.jsx'))
const UserDetailsPage = lazy(() => import('./pages/UserDetailsPage'))
const TreasuryPage = lazy(() => import('./pages/TreasuryPage'))
const AdminWalletPage = lazy(() => import('./pages/AdminWalletPage'))
const AddMoneyPage = lazy(() => import('./pages/AddMoneyPage'))
const WithdrawalsPage = lazy(() => import('./pages/WithdrawalsApiPage'))
const BillPaymentsPage = lazy(() => import('./pages/BillPaymentsPage'))
const EsimPage = lazy(() => import('./pages/EsimPage'))
const EcommerceOrderDetailsPage = lazy(() => import('./pages/EcommerceOrderDetailsPage'))
const GiftCardsPage = lazy(() => import('./pages/GiftCardsPage'))
const PendingGiftCardsPage = lazy(() => import('./pages/PendingGiftCardsPage'))
const StaffPage = lazy(() => import('./pages/StaffManagementPage'))
const AdminManagementPage = lazy(() => import('./pages/AdminManagementPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const TradeHistoryPage = lazy(() => import('./pages/TradeHistoryPage'))
const CompanyTransactionsPage = lazy(() => import('./pages/CompanyTransactionsPage'))
const Login = lazy(() => import('./pages/Login'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const MyTasksPage = lazy(() => import('./pages/MyTasksPage'))
const MyAttendancePage = lazy(() => import('./pages/MyAttendancePage'))
const ExpensesPage = lazy(() => import('./pages/ExpensesPage'))
const LetterheadPage = lazy(() => import('./pages/LetterheadPage'))
const ServiceVisibilityPage = lazy(() => import('./pages/ServiceVisibilityPage'))
const PushNotificationsPage = lazy(() => import('./pages/PushNotificationsPage'))
const KycReviewsPage = lazy(() => import('./pages/KycReviewsPage'))
const WhatsAppInboxPage = lazy(() => import('./pages/WhatsAppInboxPage'))
const SupportInboxPage = lazy(() => import('./pages/SupportInboxPage'))
const MarketplaceReportsPage = lazy(() => import('./pages/MarketplaceReportsPage'))
const MarketplaceManagementPage = lazy(() => import('./pages/MarketplaceManagementPage'))
import CardzipLoader from './components/CardzipLoader'
import { adminApi, getAdminToken, setAdminToken } from './services/api'

import './App.css'
import './responsive.css'

const EcommercePage = lazy(() => import('./pages/EcommercePage'))

function App() {
  const [admin, setAdmin] = useState(null)
  const [sessionLoading, setSessionLoading] = useState(Boolean(getAdminToken()))
  const [activeTab, setActiveTab] = useState('Overview')
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [selectedStoreOrder, setSelectedStoreOrder] = useState(null)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [pendingRequestCounts, setPendingRequestCounts] = useState(null)
  const [notificationError, setNotificationError] = useState('')

  useEffect(() => {
    if (!getAdminToken()) return
    adminApi.profile()
      .then((result) => {
        setAdmin({ ...result.data.admin, totalUsers: result.data.totalUsers })
        setActiveTab(result.data.admin.visiblePages?.[0] || (result.data.admin.role === 'staff' ? 'My Tasks' : 'Overview'))
      })
      .catch(() => setAdminToken(null))
      .finally(() => setSessionLoading(false))
  }, [])

  const handleLogin = (session) => {
    setAdminToken(session.token)
    setAdmin({ ...session.admin, totalUsers: null })
    setPendingRequestCounts(null)
    setNotificationError('')
    setActiveTab(session.admin.visiblePages?.[0] || (session.admin.role === 'staff' ? 'My Tasks' : 'Overview'))
    adminApi.profile()
      .then((result) => {
        setAdmin((current) => current?.id === result.data.admin.id
          ? { ...result.data.admin, totalUsers: result.data.totalUsers }
          : current)
      })
      .catch((error) => console.error('Could not load admin sidebar details:', error))
  }

  const handleLogout = () => {
    setAdminToken(null)
    setAdmin(null)
    setActiveTab('Overview')
    setPendingRequestCounts(null)
    setNotificationError('')
  }

  const adminId = admin?.id
  const canLoadPendingRequestCounts = admin?.role !== 'staff' || admin.visiblePages?.includes('Overview')

  useEffect(() => {
    if (!adminId || !canLoadPendingRequestCounts) return undefined

    let active = true
    let requestInFlight = false
    const loadPendingRequestCounts = async () => {
      if (requestInFlight) return
      requestInFlight = true
      try {
        const result = await adminApi.overview()
        const giftCardsPending = Number(result.data?.stats?.giftCards?.pending)
        const withdrawalsPending = Number(result.data?.stats?.pendingWithdrawals)
        if (!Number.isFinite(giftCardsPending) || giftCardsPending < 0
          || !Number.isFinite(withdrawalsPending) || withdrawalsPending < 0) {
          throw new Error('The pending request counts were missing or invalid.')
        }
        if (active) {
          setPendingRequestCounts({
            giftCards: giftCardsPending,
            withdrawals: withdrawalsPending,
          })
          setNotificationError('')
        }
      } catch (error) {
        if (active) setNotificationError(error instanceof Error ? error.message : 'An unexpected error occurred.')
      } finally {
        requestInFlight = false
      }
    }

    void loadPendingRequestCounts()
    const intervalId = window.setInterval(loadPendingRequestCounts, 60_000)
    window.addEventListener('focus', loadPendingRequestCounts)
    return () => {
      active = false
      window.clearInterval(intervalId)
      window.removeEventListener('focus', loadPendingRequestCounts)
    }
  }, [adminId, canLoadPendingRequestCounts])

  const renderPage = () => {
    switch (activeTab) {
      case 'Overview':
        return <Overview
          onNavigate={setActiveTab}
          onViewUser={(id) => { setSelectedUserId(id); setActiveTab('User Details') }}
        />
      case 'Users':
        return <UsersPage onViewUser={(id) => { setSelectedUserId(id); setActiveTab('User Details') }} />
      case 'KYC Reviews':
        return <KycReviewsPage onViewUser={(id) => { setSelectedUserId(id); setActiveTab('User Details') }} />
      case 'WhatsApp Inbox':
        return <WhatsAppInboxPage />
      case 'Support Inbox':
        return <SupportInboxPage />
      case 'Marketplace Reports':
        return <MarketplaceReportsPage />
      case 'User Details':
        return <UserDetailsPage userId={selectedUserId} onBack={() => setActiveTab('Users')} />
      case 'Treasury':
        return <TreasuryPage />
      case 'Admin Wallet':
        return <AdminWalletPage />
      case 'Add Money':
        return <AddMoneyPage canReverse={['admin', 'superadmin'].includes(admin.role)} />
      case 'Withdrawals':
        return <WithdrawalsPage />
      case 'Trade History':
        return <TradeHistoryPage />
      case 'Company Transactions':
        return <CompanyTransactionsPage />
      case 'Bill Payments':
        return <BillPaymentsPage />
      case 'Virtual Numbers':
        return <EsimPage />
      case 'E-Commerce':
        return <Suspense fallback={<CardzipLoader label="Loading orders…" />}>
          <EcommercePage key="orders" section="orders" onViewOrder={(order) => { setSelectedStoreOrder(order); setActiveTab('Order Details') }} />
        </Suspense>
      case 'Store Products':
        return <Suspense fallback={<CardzipLoader label="Loading store products…" />}>
          <EcommercePage key="products" section="products" />
        </Suspense>
      case 'Digital Submissions':
        return <Suspense fallback={<CardzipLoader label="Loading digital submissions…" />}>
          <EcommercePage key="digital-assets" section="digital-assets" />
        </Suspense>
      case 'Shop Verification':
        return <Suspense fallback={<CardzipLoader label="Loading shop applications…" />}>
          <EcommercePage key="shops" section="shops" />
        </Suspense>
      case 'Businesses & Stores':
        return <Suspense fallback={<CardzipLoader label="Loading businesses and stores…" />}>
          <MarketplaceManagementPage key="managed-shops" section="shops" />
        </Suspense>
      case 'Community Products':
        return <Suspense fallback={<CardzipLoader label="Loading community products…" />}>
          <MarketplaceManagementPage key="community-products" section="community" />
        </Suspense>
      case 'Marketplace Promotions':
        return <Suspense fallback={<CardzipLoader label="Loading marketplace promotions…" />}>
          <EcommercePage key="promotions" section="promotions" />
        </Suspense>
      case 'Banner Ads':
        return <Suspense fallback={<CardzipLoader label="Loading E-Commerce…" />}>
          <EcommercePage key="ads" section="ads" />
        </Suspense>
      case 'Order Details':
        return <EcommerceOrderDetailsPage order={selectedStoreOrder} onBack={() => setActiveTab(admin.role === 'staff' ? 'My Tasks' : 'E-Commerce')} />
      case 'Gift Cards':
        return <GiftCardsPage />
      case 'Pending Gift Card Reviews':
        return <PendingGiftCardsPage />
      case 'Staff':
        return <StaffPage key={activeTab} section="staff" />
      case 'Staff Tasks':
        return <StaffPage key={activeTab} section="tasks" />
      case 'Staff Attendance':
        return <StaffPage key={activeTab} section="attendance" />
      case 'Admin Management':
        return admin.role === 'superadmin'
          ? <AdminManagementPage />
          : <div className="section-card"><h2>Access restricted</h2><p>Only a superadmin can manage administrator accounts.</p></div>
      case 'My Tasks':
        return <MyTasksPage onViewOrder={(order) => { setSelectedStoreOrder(order); setActiveTab('Order Details') }} />
      case 'My Attendance':
        return <MyAttendancePage />
      case 'Expenses':
        return <ExpensesPage />
      case 'Company Letterhead':
        return <LetterheadPage />
      case 'Service Visibility':
        return <ServiceVisibilityPage />
      case 'Push Notifications':
        return admin.role === 'staff'
          ? <div className="section-card"><h2>Access restricted</h2><p>Only an administrator can send push notifications to users.</p></div>
          : <PushNotificationsPage />
      case 'Profile':
        return <ProfilePage admin={admin} />
      default:
        return <Overview
          onNavigate={setActiveTab}
          onViewUser={(id) => { setSelectedUserId(id); setActiveTab('User Details') }}
        />
    }
  }

  // 1. Show full-screen Login page when not authenticated
  if (sessionLoading) return <div className="login-wrapper"><CardzipLoader label="Checking your admin session…" /></div>
  if (!admin) {
    if (showForgotPassword) {
      return <Suspense fallback={<div className="login-wrapper"><CardzipLoader label="Loading password recovery…" /></div>}><ForgotPasswordPage onBack={() => setShowForgotPassword(false)} /></Suspense>
    }
    return <Suspense fallback={<div className="login-wrapper"><CardzipLoader label="Loading admin sign in…" /></div>}><Login onLogin={handleLogin} onForgotPassword={() => setShowForgotPassword(true)} /></Suspense>
  }

  // 2. Show main dashboard when authenticated
  const visiblePendingRequestCounts = canLoadPendingRequestCounts ? pendingRequestCounts : null
  const visibleNotificationError = canLoadPendingRequestCounts ? notificationError : ''
  return (
    <div className="app-container">
      <Sidebar
        activeTab={
          activeTab === 'User Details'
            ? 'Users'
            : activeTab === 'Order Details'
              ? 'E-Commerce'
              : activeTab
        }
        setActiveTab={setActiveTab}
        admin={admin}
        pendingRequestCounts={visiblePendingRequestCounts}
        onLogout={handleLogout}
      />
      <div className="main-wrapper">
        <Header
          onExport={() => window.print()}
          onQuickAction={() => setActiveTab(admin.role === 'staff' ? 'My Tasks' : 'Withdrawals')}
          pendingRequestCounts={visiblePendingRequestCounts}
          notificationError={visibleNotificationError}
          onNavigate={setActiveTab}
          canViewPendingGiftCards={admin.role !== 'staff' || admin.visiblePages?.includes('Pending Gift Card Reviews')}
          canViewWithdrawals={admin.role !== 'staff' || admin.visiblePages?.includes('Withdrawals')}
        />
        <main className="dashboard-content">
          {admin.role !== 'staff' || admin.visiblePages?.includes(activeTab) || (['Staff', 'Staff Tasks', 'Staff Attendance'].includes(activeTab) && admin.visiblePages?.includes('Staff')) || (activeTab === 'KYC Reviews' && admin.visiblePages?.includes('Users')) || (activeTab === 'User Details' && admin.visiblePages?.includes('Users')) || activeTab === 'My Tasks' || (activeTab === 'Order Details' && Boolean(selectedStoreOrder))
            ? <Suspense fallback={<CardzipLoader label="Loading admin page…" />}>{renderPage()}</Suspense>
            : <div className="section-card"><h2>Access restricted</h2><p>Your administrator has not assigned this page to your staff account.</p></div>}
        </main>
      </div>
    </div>
  )
}

export default App