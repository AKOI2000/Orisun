import { cookies } from 'next/headers';
import { ADMIN_COOKIE_NAME, isValidSessionToken } from './auth';

// Server Actions and Route Handlers are public HTTP endpoints: they can be
// called directly, from any route, regardless of what the middleware
// matcher covers. Every admin-only action and route must call this first.
export async function isAdmin() {
  const cookieStore = await cookies();
  return isValidSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export async function requireAdmin() {
  if (!(await isAdmin())) {
    throw new Error('Unauthorized');
  }
}
