export type AuthUser = {
  id: number,
  name: string,
  email: string,
  role_name: string,
  can: Record<string, boolean>,
}
