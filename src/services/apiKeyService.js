import api from "../api";

/**
 * Service for managing project API Keys via Spring Boot backend endpoints.
 * Endpoints:
 * - GET    /api/projects/{projectId}/api-keys
 * - POST   /api/projects/{projectId}/api-keys
 * - DELETE /api/projects/{projectId}/api-keys/{keyId}
 */

/**
 * Fetch all API key summaries for a specific project.
 * The backend response contains masked API keys and never contains plaintext secrets.
 *
 * @param {number|string} projectId
 * @returns {Promise<Array>} List of ApiKeySummaryResponse
 */
export async function getApiKeys(projectId) {
  if (!projectId) {
    throw new Error("Project ID is required to fetch API credentials.");
  }
  const response = await api.get(`/api/projects/${projectId}/api-keys`);
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Generate a new API key & secret for a specific project.
 * The response contains the full apiKey and the one-time plaintext apiSecret.
 *
 * @param {number|string} projectId
 * @param {"TEST"|"LIVE"} [environment="TEST"]
 * @returns {Promise<Object>} CreateApiKeyResponse { id, apiKey, apiSecret, environment, status, createdAt }
 */
export async function generateApiKey(projectId, environment = "TEST") {
  if (!projectId) {
    throw new Error("Project ID is required to generate API credentials.");
  }
  const payload = {
    environment: environment ? environment.toUpperCase() : "TEST",
  };
  const response = await api.post(`/api/projects/${projectId}/api-keys`, payload);
  return response.data;
}

/**
 * Revoke an existing API key for a project.
 *
 * @param {number|string} projectId
 * @param {number|string} keyId
 * @returns {Promise<void>}
 */
export async function revokeApiKey(projectId, keyId) {
  if (!projectId || !keyId) {
    throw new Error("Project ID and Key ID are required to revoke credentials.");
  }
  const response = await api.delete(`/api/projects/${projectId}/api-keys/${keyId}`);
  return response.data;
}

/**
 * Retrieve the configured backend base URL from environment or Axios client.
 *
 * @returns {string} Base URL string
 */
export function getBackendBaseUrl() {
  const envMode = import.meta.env.VITE_DEV || "local";
  const url =
    envMode === "local"
      ? import.meta.env.VITE_BACKEND_LOCAL_URL
      : import.meta.env.VITE_BACKEND_ONLINE_URL;

  if (url) {
    return url.replace(/\/+$/, "");
  }

  if (api.defaults?.baseURL) {
    return api.defaults.baseURL.replace(/\/+$/, "");
  }

  return "http://localhost:8000";
}
