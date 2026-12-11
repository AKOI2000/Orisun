import { NextResponse } from 'next/server';
import { checkCredentials, getSessionCookie, ADMIN_COOKIE_NAME } from '@/lib/auth';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const username = body?.username;
  const password = body?.password;

  if (typeof username !== 'string' || typeof password !== 'string') {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 400 });
  }

  if (!(await checkCredentials(username, password))) {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
  }

  const cookie = getSessionCookie();
  if (!cookie) {
    return NextResponse.json({ error: 'Login is not configured on the server.' }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
