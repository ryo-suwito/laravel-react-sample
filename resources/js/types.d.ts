import { ErrorBag, PageProps } from "@inertiajs/inertia";

export type SharedProps = PageProps & {
  errors?: Errors & ErrorBag,
  auth_user: AuthUser,
  flash: Flash,
  theme: string|null,
}

export type AuthUser = {
  id: number,
  name: string,
  email: string,
  role_name: string,
  can: Record<string, boolean>,
}

export type Flash = {
  message: string,
  error: string,
  warning: string
}

export type TemplateData = {
  id: number,
  name: string,
}

export type SelectOption = {
  label: string,
  value: string|number,
}
