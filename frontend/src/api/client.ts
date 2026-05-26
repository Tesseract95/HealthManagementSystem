import axios, { AxiosError } from "axios";
import type {
  ApiErrorBody,
  HealthAssessmentRequest,
  HealthAssessmentResponse,
  HealthCheckResponse,
} from "@/types/api";

const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || "/api/v1";

const http = axios.create({
  baseURL,
  timeout: 90_000,
  headers: { "Content-Type": "application/json" },
});

export class ApiError extends Error {
  status?: number;
  detail?: string;

  constructor(message: string, status?: number, detail?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

function unwrap(err: unknown): never {
  if (axios.isAxiosError(err)) {
    const axErr = err as AxiosError<ApiErrorBody>;
    const body = axErr.response?.data;
    const status = axErr.response?.status;

    if (axErr.code === "ECONNABORTED") {
      throw new ApiError(
        "The request timed out. The system might be under heavy load — please try again.",
        status,
      );
    }
    if (axErr.code === "ERR_NETWORK") {
      throw new ApiError(
        "Cannot reach the HealthLink API. Make sure the backend is running on port 8000.",
        status,
      );
    }
    const msg =
      body?.message ||
      body?.detail ||
      body?.error ||
      axErr.message ||
      "Unknown error";
    throw new ApiError(msg, status, body?.detail);
  }
  throw new ApiError(err instanceof Error ? err.message : "Unknown error");
}

export async function checkHealth(): Promise<HealthCheckResponse> {
  try {
    const { data } = await http.get<HealthCheckResponse>("/health", {
      timeout: 5_000,
    });
    return data;
  } catch (err) {
    unwrap(err);
  }
}

export async function runAssessment(
  payload: HealthAssessmentRequest,
): Promise<HealthAssessmentResponse> {
  try {
    const { data } = await http.post<HealthAssessmentResponse>(
      "/assess",
      payload,
    );
    return data;
  } catch (err) {
    unwrap(err);
  }
}
