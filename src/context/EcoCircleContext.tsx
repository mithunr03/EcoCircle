import React, { createContext, useContext, useEffect, useState } from 'react'
import { buildInitialTimeline, initialEcoCircleState } from '@/data/mockData'
import { generateId } from '@/lib/utils'
import type {
  EcoCircleState,
  EwCategory,
  PickupItem,
  PickupLocation,
  PickupRequest,
  PickupStatus,
  PlatformUser,
  ProcessingStage,
  UserRole,
} from '@/types/ecocircle'

const STORAGE_KEY = 'ecocircle_demo_state_v1'

interface CreatePickupPayload {
  items: PickupItem[]
  location: PickupLocation
  preferredDate: string
  timeSlot: string
  instructions?: string
}

interface EcoCircleContextValue {
  state: EcoCircleState
  currentUser: PlatformUser
  setRole: (role: UserRole) => void
  signInAsRole: (role: UserRole) => void
  signOut: () => void
  resetDemoData: () => void

  // Household actions
  createPickupRequest: (payload: CreatePickupPayload) => PickupRequest
  cancelPickupRequest: (pickupId: string) => void
  joinCommunityDrive: (driveId: string) => void
  redeemReward: (rewardId: string) => { ok: boolean; message: string }
  updateProfile: (updates: Partial<PlatformUser>) => void

  // Collector actions
  acceptPickupRequest: (pickupId: string) => void
  rejectPickupRequest: (pickupId: string) => void
  advanceCollectorStatus: (pickupId: string, nextStatus: PickupStatus) => void
  registerQrForPickup: (pickupId: string, qrCode?: string) => void

  // Recycler actions
  confirmRecyclerReceipt: (
    pickupId: string,
    verifiedWeightKg: number,
    receivingEvidenceNote: string,
    rejectedItemsNote?: string
  ) => void
  updateProcessingStage: (pickupId: string, stage: ProcessingStage) => void
  changeRecyclerPlan: (planId: string) => void

  // Admin actions
  toggleUserActive: (userId: string) => void
  updatePartnerApplication: (
    appId: string,
    status: 'Approved' | 'Rejected' | 'Suspended',
    rejectionReason?: string
  ) => void
  updateCategoryPoints: (category: EwCategory, points: number) => void
  toggleRewardAvailability: (rewardId: string) => void
}

const EcoCircleContext = createContext<EcoCircleContextValue | null>(null)

function loadInitialState(): EcoCircleState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialEcoCircleState
    const parsed = JSON.parse(raw) as EcoCircleState
    if (!parsed || !Array.isArray(parsed.pickups)) return initialEcoCircleState
    return parsed
  } catch {
    return initialEcoCircleState
  }
}

export function EcoCircleProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EcoCircleState>(loadInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state])

  const currentUser =
    state.users.find((u) => u.role === state.currentRole) ?? state.users[0]

  const setRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, currentRole: role, isAuthenticated: true }))
  }

  const signInAsRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, currentRole: role, isAuthenticated: true }))
  }

  const signOut = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }))
  }

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(initialEcoCircleState)
  }

  const createPickupRequest = (payload: CreatePickupPayload): PickupRequest => {
    const id = generateId('REQ')
    const numPart = id.split('-')[1]
    const ewasteId = `EW-TN-2026-${numPart}`
    const now = new Date().toISOString()

    const totalWeightKg = Number(
      payload.items.reduce((sum, item) => sum + item.approxWeightKg * item.quantity, 0).toFixed(2)
    )
    const estimatedPoints = payload.items.reduce(
      (sum, item) => sum + (state.pointsPerCategory[item.category] ?? 100) * item.quantity,
      0
    )

    const household = state.users.find((u) => u.role === 'household') ?? state.users[0]

    const newPickup: PickupRequest = {
      id,
      ewasteId,
      qrCode: `ECOCIRCLE:${ewasteId}:${id}`,
      householdId: household.id,
      householdName: household.name,
      householdPhone: household.phone,
      items: payload.items,
      totalWeightKg,
      location: payload.location,
      preferredDate: payload.preferredDate,
      timeSlot: payload.timeSlot,
      instructions: payload.instructions,
      status: 'Pending',
      estimatedPoints,
      createdAt: now,
      updatedAt: now,
      timeline: buildInitialTimeline(now, 0),
    }

    setState((prev) => ({
      ...prev,
      pickups: [newPickup, ...prev.pickups],
    }))

    return newPickup
  }

  const cancelPickupRequest = (pickupId: string) => {
    setState((prev) => ({
      ...prev,
      pickups: prev.pickups.map((p) =>
        p.id === pickupId ? { ...p, status: 'Cancelled', updatedAt: new Date().toISOString() } : p
      ),
    }))
  }

  const joinCommunityDrive = (driveId: string) => {
    setState((prev) => ({
      ...prev,
      drives: prev.drives.map((d) => {
        if (d.id !== driveId || d.joinedByCurrentUser) return d
        return {
          ...d,
          joinedByCurrentUser: true,
          participatingHouseholds: d.participatingHouseholds + 1,
          estimatedWeightKg: Number((d.estimatedWeightKg + 2.5).toFixed(1)),
        }
      }),
    }))
  }

  const redeemReward = (rewardId: string): { ok: boolean; message: string } => {
    const reward = state.rewardsCatalog.find((r) => r.id === rewardId)
    const household = state.users.find((u) => u.role === 'household')
    if (!reward || !household) return { ok: false, message: 'Reward not found.' }
    const balance = household.ecoPoints ?? 0
    if (balance < reward.pointsCost) {
      return { ok: false, message: 'Insufficient EcoPoints balance.' }
    }

    const txn = {
      id: generateId('TXN'),
      title: `Redeemed: ${reward.title}`,
      type: 'redeemed' as const,
      points: reward.pointsCost,
      date: new Date().toISOString().slice(0, 10),
      referenceId: reward.id,
    }

    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === household.id ? { ...u, ecoPoints: (u.ecoPoints ?? 0) - reward.pointsCost } : u
      ),
      rewardTransactions: [txn, ...prev.rewardTransactions],
    }))

    return { ok: true, message: `Voucher unlocked: ${reward.title}` }
  }

  const updateProfile = (updates: Partial<PlatformUser>) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)),
    }))
  }

  const acceptPickupRequest = (pickupId: string) => {
    const collector = state.users.find((u) => u.role === 'collector')
    if (!collector) return
    const now = new Date().toISOString()

    setState((prev) => ({
      ...prev,
      pickups: prev.pickups.map((p) => {
        if (p.id !== pickupId) return p
        const updatedTimeline = p.timeline.map((evt, idx) =>
          idx <= 1
            ? {
                ...evt,
                completed: true,
                timestamp: idx === 1 ? now : evt.timestamp,
                actor: idx === 1 ? collector.name : evt.actor,
              }
            : evt
        )
        return {
          ...p,
          collectorId: collector.id,
          collectorName: collector.name,
          status: 'Assigned',
          updatedAt: now,
          timeline: updatedTimeline,
        }
      }),
    }))
  }

  const rejectPickupRequest = (pickupId: string) => {
    setState((prev) => ({
      ...prev,
      pickups: prev.pickups.map((p) =>
        p.id === pickupId
          ? {
              ...p,
              status: 'Cancelled',
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    }))
  }

  const advanceCollectorStatus = (pickupId: string, nextStatus: PickupStatus) => {
    const now = new Date().toISOString()
    const collector = state.users.find((u) => u.role === 'collector')

    setState((prev) => ({
      ...prev,
      pickups: prev.pickups.map((p) => {
        if (p.id !== pickupId) return p
        const markCollected = nextStatus === 'Collection Completed' || nextStatus === 'QR Registration Completed'
        const updatedTimeline = p.timeline.map((evt, idx) => {
          if (markCollected && idx <= 2) {
            return {
              ...evt,
              completed: true,
              timestamp: idx === 2 ? now : evt.timestamp,
              actor: idx === 2 && collector ? collector.name : evt.actor,
            }
          }
          return evt
        })
        return {
          ...p,
          status: nextStatus,
          updatedAt: now,
          timeline: updatedTimeline,
        }
      }),
    }))
  }

  const registerQrForPickup = (pickupId: string, qrCode?: string) => {
    const now = new Date().toISOString()
    const collector = state.users.find((u) => u.role === 'collector')
    const recycler = state.users.find((u) => u.role === 'recycler')

    setState((prev) => {
      const target = prev.pickups.find((p) => p.id === pickupId)
      const newEarning =
        target && !prev.collectorEarnings.some((e) => e.pickupId === pickupId)
          ? {
              id: generateId('PAY'),
              pickupId,
              locality: `${target.location.city} (${target.location.pincode})`,
              weightKg: target.totalWeightKg,
              amountInr: Math.max(120, Math.round(target.totalWeightKg * 65)),
              status: 'Pending' as const,
              date: now.slice(0, 10),
            }
          : null

      return {
        ...prev,
        pickups: prev.pickups.map((p) => {
          if (p.id !== pickupId) return p
          const updatedTimeline = p.timeline.map((evt, idx) =>
            idx <= 3
              ? {
                  ...evt,
                  completed: true,
                  timestamp: idx === 3 ? now : evt.timestamp,
                  actor: idx === 3 && collector ? collector.name : evt.actor,
                }
              : evt
          )
          return {
            ...p,
            qrCode: qrCode || p.qrCode,
            recyclerId: recycler?.id,
            recyclerName: recycler?.name ?? 'GreenGrid Recovery Pvt. Ltd. (Demo)',
            status: 'QR Registration Completed',
            processingStage: 'Received',
            updatedAt: now,
            timeline: updatedTimeline,
          }
        }),
        collectorEarnings: newEarning
          ? [newEarning, ...prev.collectorEarnings]
          : prev.collectorEarnings,
      }
    })
  }

  const confirmRecyclerReceipt = (
    pickupId: string,
    verifiedWeightKg: number,
    receivingEvidenceNote: string,
    rejectedItemsNote?: string
  ) => {
    const now = new Date().toISOString()
    const recycler = state.users.find((u) => u.role === 'recycler')

    setState((prev) => {
      const target = prev.pickups.find((p) => p.id === pickupId)
      const shouldAward = target && !target.awardedPoints
      const pointsToAward = target?.estimatedPoints ?? 0

      return {
        ...prev,
        pickups: prev.pickups.map((p) => {
          if (p.id !== pickupId) return p
          const updatedTimeline = p.timeline.map((evt, idx) =>
            idx <= 4
              ? {
                  ...evt,
                  completed: true,
                  timestamp: idx === 4 ? now : evt.timestamp,
                  actor: idx === 4 && recycler ? recycler.name : evt.actor,
                }
              : evt
          )
          return {
            ...p,
            verifiedWeightKg,
            receivingEvidenceNote,
            rejectedItemsNote,
            status: 'Received by Recycler',
            processingStage: 'Under Inspection',
            awardedPoints: p.awardedPoints ?? p.estimatedPoints,
            updatedAt: now,
            timeline: updatedTimeline,
          }
        }),
        users: shouldAward
          ? prev.users.map((u) =>
              u.id === target.householdId
                ? { ...u, ecoPoints: (u.ecoPoints ?? 0) + pointsToAward }
                : u
            )
          : prev.users,
        rewardTransactions: shouldAward
          ? [
              {
                id: generateId('TXN'),
                title: `Verified Recycling — ${target.id}`,
                type: 'earned',
                points: pointsToAward,
                date: now.slice(0, 10),
                referenceId: target.ewasteId,
              },
              ...prev.rewardTransactions,
            ]
          : prev.rewardTransactions,
        collectorEarnings: prev.collectorEarnings.map((e) =>
          e.pickupId === pickupId ? { ...e, status: 'Paid', weightKg: verifiedWeightKg } : e
        ),
      }
    })
  }

  const updateProcessingStage = (pickupId: string, stage: ProcessingStage) => {
    const now = new Date().toISOString()
    const recycler = state.users.find((u) => u.role === 'recycler')

    const stageToTimelineIdx: Record<ProcessingStage, number> = {
      Received: 4,
      'Under Inspection': 4,
      'Under Processing': 5,
      'Material Recovered': 6,
      'Processing Completed': 6,
    }

    const maxIdx = stageToTimelineIdx[stage]
    const nextStatus: PickupStatus =
      stage === 'Processing Completed' || stage === 'Material Recovered'
        ? 'Completed'
        : 'Under Processing'

    setState((prev) => ({
      ...prev,
      pickups: prev.pickups.map((p) => {
        if (p.id !== pickupId) return p
        const updatedTimeline = p.timeline.map((evt, idx) =>
          idx <= maxIdx
            ? {
                ...evt,
                completed: true,
                timestamp: idx === maxIdx ? now : evt.timestamp,
                actor: idx >= 4 && recycler ? recycler.name : evt.actor,
              }
            : evt
        )
        return {
          ...p,
          processingStage: stage,
          status: nextStatus,
          updatedAt: now,
          timeline: updatedTimeline,
        }
      }),
    }))
  }

  const changeRecyclerPlan = (planId: string) => {
    setState((prev) => ({ ...prev, recyclerPlanId: planId }))
  }

  const toggleUserActive = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, active: !u.active } : u)),
    }))
  }

  const updatePartnerApplication = (
    appId: string,
    status: 'Approved' | 'Rejected' | 'Suspended',
    rejectionReason?: string
  ) => {
    setState((prev) => ({
      ...prev,
      partnerApplications: prev.partnerApplications.map((a) =>
        a.id === appId ? { ...a, status, rejectionReason } : a
      ),
    }))
  }

  const updateCategoryPoints = (category: EwCategory, points: number) => {
    setState((prev) => ({
      ...prev,
      pointsPerCategory: {
        ...prev.pointsPerCategory,
        [category]: Math.max(10, points),
      },
    }))
  }

  const toggleRewardAvailability = (rewardId: string) => {
    setState((prev) => ({
      ...prev,
      rewardsCatalog: prev.rewardsCatalog.map((r) =>
        r.id === rewardId ? { ...r, available: !r.available } : r
      ),
    }))
  }

  return (
    <EcoCircleContext.Provider
      value={{
        state,
        currentUser,
        setRole,
        signInAsRole,
        signOut,
        resetDemoData,
        createPickupRequest,
        cancelPickupRequest,
        joinCommunityDrive,
        redeemReward,
        updateProfile,
        acceptPickupRequest,
        rejectPickupRequest,
        advanceCollectorStatus,
        registerQrForPickup,
        confirmRecyclerReceipt,
        updateProcessingStage,
        changeRecyclerPlan,
        toggleUserActive,
        updatePartnerApplication,
        updateCategoryPoints,
        toggleRewardAvailability,
      }}
    >
      {children}
    </EcoCircleContext.Provider>
  )
}

export function useEcoCircle() {
  const ctx = useContext(EcoCircleContext)
  if (!ctx) throw new Error('useEcoCircle must be used inside EcoCircleProvider')
  return ctx
}
