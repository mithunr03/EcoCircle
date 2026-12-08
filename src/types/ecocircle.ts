export type UserRole = 'household' | 'collector' | 'recycler' | 'admin'

export type EwCategory =
  | 'Smartphones'
  | 'Laptops'
  | 'Tablets'
  | 'Batteries'
  | 'Chargers and cables'
  | 'Keyboards and mice'
  | 'Printers'
  | 'Other electronic devices'

export type PickupStatus =
  | 'Pending'
  | 'Assigned'
  | 'On the Way'
  | 'Arrived'
  | 'Collection Completed'
  | 'QR Registration Completed'
  | 'Received by Recycler'
  | 'Under Processing'
  | 'Completed'
  | 'Cancelled'

export type ProcessingStage =
  | 'Received'
  | 'Under Inspection'
  | 'Under Processing'
  | 'Material Recovered'
  | 'Processing Completed'

export interface PickupItem {
  id: string
  category: EwCategory
  name: string
  quantity: number
  condition: 'Working' | 'Damaged' | 'Non-functional' | 'Parts Only'
  approxWeightKg: number
}

export interface TrackingEvent {
  id: string
  stage:
    | 'Pickup Requested'
    | 'Collector Assigned'
    | 'Items Collected'
    | 'QR Registered'
    | 'Received by Recycler'
    | 'Under Processing'
    | 'Recycled / Material Recovered'
  timestamp: string
  actor: string
  verificationNote: string
  completed: boolean
}

export interface PickupLocation {
  address: string
  city: string
  pincode: string
  landmark?: string
  lat: number
  lng: number
}

export interface PickupRequest {
  id: string
  ewasteId: string
  qrCode: string
  householdId: string
  householdName: string
  householdPhone: string
  collectorId?: string
  collectorName?: string
  recyclerId?: string
  recyclerName?: string
  items: PickupItem[]
  totalWeightKg: number
  verifiedWeightKg?: number
  location: PickupLocation
  preferredDate: string
  timeSlot: string
  instructions?: string
  status: PickupStatus
  processingStage?: ProcessingStage
  estimatedPoints: number
  awardedPoints?: number
  createdAt: string
  updatedAt: string
  timeline: TrackingEvent[]
  rejectedItemsNote?: string
  receivingEvidenceNote?: string
}

export interface CommunityDrive {
  id: string
  title: string
  locality: string
  city: string
  pincode: string
  date: string
  timeWindow: string
  participatingHouseholds: number
  targetHouseholds: number
  estimatedWeightKg: number
  status: 'Upcoming' | 'Active' | 'Completed'
  joinedByCurrentUser: boolean
  coordinatorName: string
  lat: number
  lng: number
}

export interface RewardTransaction {
  id: string
  title: string
  type: 'earned' | 'redeemed'
  points: number
  date: string
  referenceId: string
}

export interface RewardCatalogItem {
  id: string
  title: string
  partner: string
  category: 'Shopping Voucher' | 'Mobile Recharge' | 'Local Discount' | 'Eco Product'
  pointsCost: number
  valueLabel: string
  description: string
  available: boolean
}

export interface CollectorEarningsRecord {
  id: string
  pickupId: string
  locality: string
  weightKg: number
  amountInr: number
  status: 'Paid' | 'Pending' | 'Estimated'
  date: string
}

export interface PartnerApplication {
  id: string
  name: string
  type: 'Collector' | 'Recycler'
  city: string
  contactPerson: string
  phone: string
  email: string
  licenseNumber: string
  documentsCount: number
  submittedAt: string
  status: 'Pending Verification' | 'Approved' | 'Rejected' | 'Suspended'
  rejectionReason?: string
}

export interface PlatformUser {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  city: string
  active: boolean
  joinedAt: string
  ecoPoints?: number
  savedAddresses?: PickupLocation[]
}

export interface SubscriptionPlan {
  id: string
  name: string
  monthlyInr: number
  batchLimit: string
  features: string[]
  current?: boolean
}

export interface EcoCircleState {
  currentRole: UserRole
  isAuthenticated: boolean
  users: PlatformUser[]
  pickups: PickupRequest[]
  drives: CommunityDrive[]
  rewardTransactions: RewardTransaction[]
  rewardsCatalog: RewardCatalogItem[]
  collectorEarnings: CollectorEarningsRecord[]
  partnerApplications: PartnerApplication[]
  pointsPerCategory: Record<EwCategory, number>
  recyclerPlanId: string
}
