export interface CosmicBase {
  id: string
  slug: string
  title: string
  type: string
  created_at: string
  modified_at: string
}

export type CoverageStatus = 'Covered' | 'Planned' | 'Not Covered'
export type VerificationStatus = 'Verified' | 'Pending' | 'Unverified'
export type Classification = 'Observed Spread' | 'Candidate' | 'Simulated Success' | 'Rejected'

export interface NetworkRef {
  id: string
  slug: string
  title: string
}

export interface Network extends CosmicBase {
  type: 'networks'
  metadata: {
    chain_id?: number | string
    coverage_status?: CoverageStatus | string
    l2_data_fee?: boolean | string
    last_verified?: string
    notes?: string
  }
}

export interface DexAdapter extends CosmicBase {
  type: 'dex-adapters'
  metadata: {
    network?: NetworkRef | string
    protocol_type?: string
    factory_address?: string
    quoter_address?: string
    source_url?: string
    verification_status?: VerificationStatus | string
    verified_on?: string
    unverified_notes?: string
  }
}

export interface ScanResult extends CosmicBase {
  type: 'scan-results'
  metadata: {
    observed_at?: string
    block_number?: number | string
    data_age_ms?: number | string
    network?: NetworkRef | string
    classification?: Classification | string
    simulation_status?: string
    start_asset_address?: string
    input_amount?: number | string
    path?: unknown
    gross_profit?: number | string
    total_costs?: number | string
    cost_breakdown?: unknown
    net_profit?: number | string
    safety_margin_bps?: number | string
    next_block_recheck?: string | boolean
    demo_data?: boolean | string
    notes?: string
  }
}

export interface PathLeg {
  dex: string
  pool: string
  tokenIn: string
  tokenOut: string
  amountOut: string
}

export interface CostRow {
  label: string
  value: string
}

export interface FilterOption {
  value: string
  label: string
}