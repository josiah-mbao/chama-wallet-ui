// API Response types based on FastAPI backend
export interface User {
  id: number;
  email: string;
  role: 'member' | 'treasurer' | 'owner';
  created_at: string;
  is_active: boolean;
}

export interface UserCreate {
  email: string;
  password: string;
  role: 'member' | 'treasurer' | 'owner';
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface TokenData {
  email?: string;
  role?: string;
  exp?: number;
}

export interface Chama {
  id: number;
  name: string;
  description: string;
  owner_id: number;
  created_at: string;
  updated_at: string;
  owner?: User;
}

export interface ChamaCreate {
  name: string;
  description: string;
}

export interface Member {
  id: number;
  chama_id: number;
  user_id: number;
  role: 'member' | 'treasurer';
  joined_at: string;
  user?: User;
  chama?: Chama;
}

export interface MemberCreate {
  member_email: string;
}

export interface Contribution {
  id: number;
  chama_id: number;
  member_id: number;
  amount: number;
  created_at: string;
  member?: Member;
  chama?: Chama;
}

export interface ContributionCreate {
  amount: number;
}

export interface AnalyticsSummary {
  total_contributions: number;
  total_members: number;
  average_contribution: number;
  recent_contributions: Contribution[];
  contribution_trends: {
    date: string;
    amount: number;
  }[];
}

export interface AnalyticsDetailed {
  contributions_by_member: {
    member_id: number;
    member_name: string;
    total_contributions: number;
    contribution_count: number;
  }[];
  monthly_trends: {
    month: string;
    total: number;
    count: number;
  }[];
  yearly_summary: {
    year: number;
    total: number;
    average_monthly: number;
  }[];
}

// API Response wrapper
export interface APIResponse<T> {
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

// WebSocket message types
export interface WebSocketMessage {
  type: 'contribution_added' | 'member_joined' | 'chama_updated';
  data: Contribution | Member | Chama;
  timestamp: string;
}

// Auth context types
export interface AuthUser {
  user: User;
  token: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: UserCreate) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Common API error types
export interface APIError {
  detail: string;
  status_code: number;
}

export interface ValidationError {
  loc: string[];
  msg: string;
  type: string;
}
