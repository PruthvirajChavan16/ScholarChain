import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface DetectScamPayload {
  text: string;
  url?: string;
  context?: string;
}

export interface DetectScamResponse {
  scam_probability: number;
  red_flags: string[];
  verified_alternatives: string[];
  recommendation: string;
}

export interface VerifyCredentialPayload {
  scholarship_id: string;
  student_id?: string;
}

export interface VerifyCredentialResponse {
  verified: boolean;
  credential?: {
    scholarship_name: string;
    university: string;
    amount: number;
    issue_date: string;
    blockchain_tx: string;
  };
}

export interface ReportScamPayload {
  url: string;
  description: string;
  evidence?: string;
  category?: string;
}

export interface ReportScamResponse {
  report_id: number;
  status: string;
  created_at: string;
}

export async function detectScam(payload: DetectScamPayload) {
  const { data } = await axios.post<DetectScamResponse>(
    `${API_URL}/api/v1/detect-scam`,
    payload,
  );
  return data;
}

export async function verifyCredential(payload: VerifyCredentialPayload) {
  const { data } = await axios.post<VerifyCredentialResponse>(
    `${API_URL}/api/v1/verify-credential`,
    payload,
  );
  return data;
}

export async function reportScam(payload: ReportScamPayload) {
  const { data } = await axios.post<ReportScamResponse>(
    `${API_URL}/api/v1/report-scam`,
    payload,
  );
  return data;
}

