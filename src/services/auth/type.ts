// import { Address } from "service/social-worker/customer/type";

import { Profile } from "service/type";

export interface LoginData {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginResponse {
  token: string;
  employee: Admin;
}
export interface TwoFactorResponse {
  two_factor_enabled: boolean;
}

export interface Admin {
  id: number;
  created_at: Date;
  updated_at: Date;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  is_active: boolean;
  position: string;
  user_type: number;
  city_id: number;
  role: string;
  two_factor_enabled: boolean;
  // city: Address;
  profile: Profile;
  profile_id: number;
  district_id: number;
  agency_id: number;
}
