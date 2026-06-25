const TOKEN_KEY = "accessToken"

/** Set to false when real authentication is wired up. */
export const BYPASS_AUTH = true

export function getAccessToken(): string | null {
  if (BYPASS_AUTH) return "bypass-token"
  return localStorage.getItem(TOKEN_KEY)
}

export function setAccessToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearAccessToken(): void {
  if (BYPASS_AUTH) return
  localStorage.removeItem(TOKEN_KEY)
}

export function checkIsAuthenticated(): boolean {
  return BYPASS_AUTH || !!localStorage.getItem(TOKEN_KEY)
}
