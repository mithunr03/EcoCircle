import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { EcoCircleProvider } from '@/context/EcoCircleContext'
import { ToastProvider } from '@/components/ui/Toast'

import { LandingPage } from '@/pages/LandingPage'
import { SignInPage } from '@/pages/SignInPage'

import { HouseholdShell } from '@/pages/household/HouseholdShell'
import { HouseholdOverview } from '@/pages/household/HouseholdOverview'
import { SchedulePickupPage } from '@/pages/household/SchedulePickupPage'
import { MyPickupsPage } from '@/pages/household/MyPickupsPage'
import { TrackEwastePage } from '@/pages/household/TrackEwastePage'
import { CommunityDrivesPage } from '@/pages/household/CommunityDrivesPage'
import { EcoPointsWalletPage } from '@/pages/household/EcoPointsWalletPage'
import { CollectionHistoryPage } from '@/pages/household/CollectionHistoryPage'
import { HouseholdProfilePage } from '@/pages/household/HouseholdProfilePage'

import { CollectorShell } from '@/pages/collector/CollectorShell'
import { CollectorOverview } from '@/pages/collector/CollectorOverview'
import { AvailableRequestsPage } from '@/pages/collector/AvailableRequestsPage'
import { AssignedPickupsPage } from '@/pages/collector/AssignedPickupsPage'
import { MyRoutesPage } from '@/pages/collector/MyRoutesPage'
import { QrScannerPage } from '@/pages/collector/QrScannerPage'
import { CollectorEarningsPage } from '@/pages/collector/CollectorEarningsPage'
import { CollectorHistoryPage } from '@/pages/collector/CollectorHistoryPage'

import { RecyclerShell } from '@/pages/recycler/RecyclerShell'
import { RecyclerOverview } from '@/pages/recycler/RecyclerOverview'
import { RecyclerIncomingPage } from '@/pages/recycler/RecyclerIncomingPage'
import { RecyclerProcessingPage } from '@/pages/recycler/RecyclerProcessingPage'
import { RecyclerInventoryReportsPage } from '@/pages/recycler/RecyclerInventoryReportsPage'
import { RecyclerSubscriptionPage } from '@/pages/recycler/RecyclerSubscriptionPage'

import { AdminShell } from '@/pages/admin/AdminShell'
import { AdminOverview } from '@/pages/admin/AdminOverview'
import { AdminUsersPartnersPage } from '@/pages/admin/AdminUsersPartnersPage'
import { AdminOperationsPage } from '@/pages/admin/AdminOperationsPage'
import { AdminRewardsPaymentsPage } from '@/pages/admin/AdminRewardsPaymentsPage'
import { AdminAnalyticsSettingsPage } from '@/pages/admin/AdminAnalyticsSettingsPage'

export default function App() {
  return (
    <EcoCircleProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signin" element={<SignInPage />} />

            {/* Household Portal */}
            <Route path="/dashboard" element={<HouseholdShell />}>
              <Route index element={<HouseholdOverview />} />
              <Route path="schedule-pickup" element={<SchedulePickupPage />} />
              <Route path="pickups" element={<MyPickupsPage />} />
              <Route path="track" element={<TrackEwastePage />} />
              <Route path="track/:id" element={<TrackEwastePage />} />
              <Route path="community-drives" element={<CommunityDrivesPage />} />
              <Route path="wallet" element={<EcoPointsWalletPage />} />
              <Route path="history" element={<CollectionHistoryPage />} />
              <Route path="profile" element={<HouseholdProfilePage />} />
              <Route path="settings" element={<HouseholdProfilePage />} />
            </Route>

            {/* Collector Portal */}
            <Route path="/collector" element={<CollectorShell />}>
              <Route index element={<CollectorOverview />} />
              <Route path="available" element={<AvailableRequestsPage />} />
              <Route path="assigned" element={<AssignedPickupsPage />} />
              <Route path="routes" element={<MyRoutesPage />} />
              <Route path="scanner" element={<QrScannerPage />} />
              <Route path="history" element={<CollectorHistoryPage />} />
              <Route path="earnings" element={<CollectorEarningsPage />} />
              <Route path="profile" element={<HouseholdProfilePage />} />
            </Route>

            {/* Recycler Portal */}
            <Route path="/recycler" element={<RecyclerShell />}>
              <Route index element={<RecyclerOverview />} />
              <Route path="incoming" element={<RecyclerIncomingPage />} />
              <Route path="received" element={<RecyclerProcessingPage mode="received" />} />
              <Route path="qr-verification" element={<RecyclerProcessingPage mode="qr" />} />
              <Route path="processing" element={<RecyclerProcessingPage mode="processing" />} />
              <Route path="inventory" element={<RecyclerInventoryReportsPage mode="inventory" />} />
              <Route path="reports" element={<RecyclerInventoryReportsPage mode="reports" />} />
              <Route path="subscription" element={<RecyclerSubscriptionPage />} />
              <Route path="profile" element={<HouseholdProfilePage />} />
            </Route>

            {/* Admin Portal */}
            <Route path="/admin" element={<AdminShell />}>
              <Route index element={<AdminOverview />} />
              <Route path="users" element={<AdminUsersPartnersPage mode="users" />} />
              <Route path="collectors" element={<AdminUsersPartnersPage mode="collectors" />} />
              <Route path="recyclers" element={<AdminUsersPartnersPage mode="recyclers" />} />
              <Route path="pickups" element={<AdminOperationsPage mode="pickups" />} />
              <Route path="drives" element={<AdminOperationsPage mode="drives" />} />
              <Route path="tracking" element={<AdminOperationsPage mode="tracking" />} />
              <Route path="rewards" element={<AdminRewardsPaymentsPage mode="rewards" />} />
              <Route path="payments" element={<AdminRewardsPaymentsPage mode="payments" />} />
              <Route path="analytics" element={<AdminAnalyticsSettingsPage mode="analytics" />} />
              <Route path="settings" element={<AdminAnalyticsSettingsPage mode="settings" />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </EcoCircleProvider>
  )
}
