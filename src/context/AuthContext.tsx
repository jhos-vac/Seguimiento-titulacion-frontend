import { useEffect, useState, type ReactNode } from "react";
import { api } from "../api/api";
import { Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import { LoadingScreen } from "./types-utils/LoadingScreen";
import type { MeDto } from "./types-utils/types";

// Roles válidos en el sistema. Se usan para proteger rutas y redirigir al usuario.
export type UserRole = "ROLE_ADMIN" | "ROLE_COORDINATOR" | "ROLE_TUTOR" | "ROLE_JURY";

// Mapa de redirección según rol. Se usa en HomeRedirect para enviar al usuario
// a la ruta correspondiente después de iniciar sesión.
const roleRedirectMap: Record<UserRole, string> = {
  ROLE_ADMIN: "/admin",
  ROLE_COORDINATOR: "/coordinator",
  ROLE_TUTOR: "/tutor",
  ROLE_JURY: "/jury/predefense",
};

// Normaliza roles que pueden venir sin el prefijo "ROLE_".
export const normalizeRoles = (roles: string[]) =>
  roles.map((role) => (role.startsWith("ROLE_") ? role : `ROLE_${role}`));

// Limpia datos de autenticación del navegador.
const clearAuth = () => {
  localStorage.clear();
  sessionStorage.clear();
};

// Comprueba si una cadena es un rol válido de usuario.
function isUserRole(role: string): role is UserRole {
  return ["ROLE_ADMIN", "ROLE_COORDINATOR", "ROLE_TUTOR", "ROLE_JURY"].includes(role);
}

// Hook reutilizable que devuelve el usuario actual, el estado de carga y el token.
// Primero lee el usuario de sessionStorage para evitar llamadas repetidas a /me.
// Si no hay usuario en caché y existe token, hace una petición a /me.
function useMe() {
  const token = localStorage.getItem("token");
  const [me, setMe] = useState<MeDto | null>(() => {
    const cached = sessionStorage.getItem("me");
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(!me && !!token);

  useEffect(() => {
    if (!token || me) return;

    let active = true;

    const fetchUser = async () => {
      try {
        const { data } = await api.get<MeDto>("/me");
        if (!active) return;
        setMe(data);
        sessionStorage.setItem("me", JSON.stringify(data));
      } catch {
        if (!active) return;
        clearAuth();
        setMe(null);
      } finally {
        if (!active) return;
        setLoading(false);
      }
    };

    fetchUser();

    return () => {
      active = false;
    };
  }, [token, me]);

  return { me, loading, token };
}

// Componente para proteger rutas que sólo puede ver un rol concreto.
// Usa RequireAnyRole internamente para validar el acceso.
export function RequireRole({
  children,
  role,
}: {
  children: ReactNode;
  role: UserRole;
}) {
  return <RequireAnyRole rolesAllowed={[role]}>{children}</RequireAnyRole>;
}

// Componente de protección de rutas que comprueba si el usuario actual tiene
// alguno de los roles permitidos. Si no hay token o la sesión es inválida,
// redirige al login.
export function RequireAnyRole({
  children,
  rolesAllowed,
}: {
  children: ReactNode;
  rolesAllowed: UserRole[];
}) {
  const { me, loading, token } = useMe();

  if (!token) return <Navigate to="/" replace />;
  if (loading && !me) return <LoadingScreen />;
  if (!me) return <Navigate to="/" replace />;

  const userRoles = normalizeRoles(me.roles);
  const allowed = rolesAllowed.some((role) => userRoles.includes(role));

  return allowed ? <>{children}</> : <Navigate to="/" replace />;
}

// Componente de redirección inicial. Decide a qué página enviar al usuario
// según su rol cuando entra a la ruta raíz.
export function HomeRedirect() {
  const { me, loading, token } = useMe();

  if (!token) return <LoginPage />;
  if (loading) return <LoadingScreen />;

  if (!me) {
    clearAuth();
    return <LoginPage />;
  }

  const roles = normalizeRoles(me.roles);
  const redirectRole = roles.find(isUserRole);

  if (redirectRole) {
    return <Navigate to={roleRedirectMap[redirectRole]} replace />;
  }

  clearAuth();
  return <LoginPage />;
}
