export type LaunchRouteKey = 'home' | 'live' | 'login' | 'signup' | 'catch-all';

export interface LaunchRouteInfo {
  normalizedPath: string;
  routeKey: LaunchRouteKey;
  destinationNote: string | null;
  isNotFound: false;
}

export function normalizePathname(rawPathname: string): string {
  const trimmed = (rawPathname || '/').trim();
  const pathOnly = trimmed.split('?')[0].split('#')[0];
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const collapsed = withLeadingSlash.replace(/\/+/g, '/');
  if (collapsed.length > 1 && collapsed.endsWith('/')) {
    return collapsed.slice(0, -1).toLowerCase();
  }
  return collapsed.toLowerCase() || '/';
}

export function resolveLaunchRoute(rawPathname: string): LaunchRouteInfo {
  const normalizedPath = normalizePathname(rawPathname);

  if (normalizedPath === '/') {
    return {
      normalizedPath,
      routeKey: 'home',
      destinationNote: null,
      isNotFound: false,
    };
  }

  if (normalizedPath === '/live' || normalizedPath.startsWith('/live/')) {
    return {
      normalizedPath,
      routeKey: 'live',
      destinationNote: 'Live workspace access opens here in a few days.',
      isNotFound: false,
    };
  }

  if (normalizedPath === '/login' || normalizedPath.startsWith('/login/')) {
    return {
      normalizedPath,
      routeKey: 'login',
      destinationNote: 'Workspace sign-in opens here in a few days.',
      isNotFound: false,
    };
  }

  if (normalizedPath === '/signup' || normalizedPath.startsWith('/signup/')) {
    return {
      normalizedPath,
      routeKey: 'signup',
      destinationNote: 'New workspace signup opens here in a few days.',
      isNotFound: false,
    };
  }

  return {
    normalizedPath,
    routeKey: 'catch-all',
    destinationNote: 'This workspace route is being prepared for launch.',
    isNotFound: false,
  };
}
