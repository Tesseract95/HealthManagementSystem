export type UrgencyLevel = "low" | "medium" | "high" | "emergency";
export type Severity = "mild" | "moderate" | "severe";

export interface Symptom {
  name: string;
  severity: string;
  duration?: string | null;
}

export interface SymptomExtraction {
  symptoms: Symptom[];
  primary_complaint: string;
  urgency_level: string;
  additional_context?: string | null;
}

export interface Doctor {
  name: string;
  specialty: string;
  experience_years: number;
  rating: number;
  availability: string;
  location?: string | null;
}

export interface DoctorRecommendation {
  recommended_doctors: Doctor[];
  specialty_rationale: string;
  match_score: number;
}

export interface TimeSlot {
  doctor_name: string;
  date: string;
  time: string;
  duration_minutes: number;
  slot_id: string;
}

export interface SchedulingRecommendation {
  available_slots: TimeSlot[];
  recommended_slot?: TimeSlot | null;
  scheduling_notes?: string | null;
}

export interface HealthSummary {
  summary: string;
  key_findings: string[];
  recommended_actions: string[];
  urgency_assessment: string;
  disclaimer: string;
}

export interface HealthAssessmentRequest {
  user_input: string;
  user_id?: string | null;
  preferred_date?: string | null;
  preferred_location?: string | null;
}

export interface HealthAssessmentResponse {
  request_id: string;
  timestamp: string;
  symptom_analysis: SymptomExtraction;
  doctor_recommendations: DoctorRecommendation;
  scheduling_options: SchedulingRecommendation;
  health_summary: HealthSummary;
  metadata?: Record<string, unknown>;
}

export interface HealthCheckResponse {
  status: string;
  timestamp: string;
  version: string;
  services: Record<string, string>;
}

export interface ApiErrorBody {
  error?: string;
  message?: string;
  detail?: string;
}
