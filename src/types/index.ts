// =============================================================================
// ChainProof — TypeScript Type Definitions
// Matches backend Prisma models and API response shapes
// =============================================================================

// ─── Enums ───────────────────────────────────────────────────────────────────

export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
  ENTERPRISE = 'ENTERPRISE',
}

export enum DataType {
  FILE = 'FILE',
  TEXT = 'TEXT',
  JSON = 'JSON',
  DATABASE_SNAPSHOT = 'DATABASE_SNAPSHOT',
  API_RESPONSE = 'API_RESPONSE',
}

export enum RecordStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  FAILED = 'FAILED',
  REVOKED = 'REVOKED',
}

export enum VerifyResult {
  MATCH = 'MATCH',
  TAMPERED = 'TAMPERED',
  NOT_FOUND = 'NOT_FOUND',
}

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name: string;
  walletAddress: string | null;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// ─── Hash Record ─────────────────────────────────────────────────────────────

export interface HashRecord {
  id: string;
  dataHash: string;
  sha256Hash: string;
  label: string;
  dataType: DataType;
  fileSizeBytes: number | null;
  mimeType: string | null;
  metadataUri: string | null;
  txHash: string | null;
  blockNumber: number | null;
  chainId: number;
  contractAddress: string;
  status: RecordStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
  verifications?: Verification[];
  auditLogs?: AuditLog[];
}

// ─── Verification ────────────────────────────────────────────────────────────

export interface Verification {
  id: string;
  recordId: string;
  verifiedHash: string;
  result: VerifyResult;
  verifiedBy: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

// ─── Audit Log ───────────────────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  recordId: string | null;
  action: string;
  actor: string;
  details: JsonValue;
  txHash: string | null;
  createdAt: string;
}

// ─── API Key ─────────────────────────────────────────────────────────────────

export interface ApiKey {
  id: string;
  key: string;
  label: string;
  userId: string;
  lastUsed: string | null;
  expiresAt: string | null;
  createdAt: string;
}

// ─── API Responses ───────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─── Hash Compute ────────────────────────────────────────────────────────────

export interface HashComputeResult {
  sha256: string;
  keccak256: string;
  size: number;
  mimeType: string | null;
}

export interface HashRegisterResult {
  recordId: string;
  txHash: string;
  dataHash: string;
  status: RecordStatus;
}

export interface HashVerifyResult {
  exists: boolean;
  record: HashRecord | null;
  onChainData: OnChainRecord | null;
  match: boolean;
}

export interface FileVerifyResult {
  result: VerifyResult;
  record: HashRecord | null;
  diff: {
    registeredHash: string;
    providedHash: string;
  } | null;
}

// ─── On-Chain Data ───────────────────────────────────────────────────────────

export interface OnChainRecord {
  dataHash: string;
  registeredBy: string;
  timestamp: number;
  metadataURI: string;
  dataType: string;
  label: string;
  exists: boolean;
  version: number;
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalRecords: number;
  successfulVerifications: number;
  tamperAttempts: number;
  pendingRecords: number;
}

export interface ActivityDataPoint {
  date: string;
  registrations: number;
  verifications: number;
}

export interface TamperAlert {
  id: string;
  recordId: string;
  recordLabel: string;
  detectedAt: string;
  details: string;
}

// ─── Filters ─────────────────────────────────────────────────────────────────

export interface RecordFilters {
  status?: RecordStatus;
  dataType?: DataType;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ─── Socket Events ───────────────────────────────────────────────────────────

export interface SocketHashRegistered {
  recordId: string;
  txHash: string;
  dataHash: string;
  label: string;
  status: RecordStatus;
}

export interface SocketHashVerified {
  recordId: string;
  result: VerifyResult;
  verifiedBy: string;
}

export interface SocketTamperDetected {
  recordId: string;
  recordLabel: string;
  details: string;
}

export interface SocketStatusUpdate {
  recordId: string;
  status: RecordStatus;
  message: string;
}
