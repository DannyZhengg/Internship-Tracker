const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8000"

export async function authenticatedFetch(
    path: string,
    getToken: () => Promise<string | null>,
    options: RequestInit = {}
): Promise<Response> {
    const token = await getToken()

    if (!token) {
        throw new Error("Not authenticated")
    }

    const headers = new Headers(options.headers)

    headers.set("Authorization", `Bearer ${token}`)

    return fetch(`${API_URL}${path}`, {
        ...options,
        headers
    })
}