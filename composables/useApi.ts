const API_SECRET = "change-me-in-production";

export function useApi() {
    const headers = { Authorization: `Bearer ${API_SECRET}` };

    function get<T>(url: string) {
        return useFetch<T>(url, { headers });
    }

    function post<T>(url: string, body: Record<string, unknown>) {
        return $fetch<T>(url, { method: "POST", headers, body });
    }

    function patch<T>(url: string, body: Record<string, unknown>) {
        return $fetch<T>(url, { method: "PATCH", headers, body });
    }

    function del<T>(url: string) {
        return $fetch<T>(url, { method: "DELETE", headers });
    }

    return { get, post, patch, del };
}
