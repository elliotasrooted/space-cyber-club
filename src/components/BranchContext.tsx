import { createContext, ReactNode, useContext, useMemo, useState } from 'react'
import { branches, Branch } from '../data/branches'

type BranchContextValue = {
  branch: Branch
  branchIndex: number
  setBranchId: (id: string) => void
}

const BranchContext = createContext<BranchContextValue | null>(null)

export function BranchProvider({ children }: { children: ReactNode }) {
  const [branchId, setBranchId] = useState(branches[0].id)
  const branchIndex = Math.max(0, branches.findIndex((item) => item.id === branchId))
  const value = useMemo(() => ({ branch: branches[branchIndex], branchIndex, setBranchId }), [branchIndex])
  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>
}

export function useBranch() {
  const value = useContext(BranchContext)
  if (!value) throw new Error('useBranch must be used inside BranchProvider')
  return value
}
