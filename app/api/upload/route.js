import { NextResponse } from 'next/server';
import { uploadToCloudinary, deleteFromCloudinary } from '@/lib/cloudinary';
import { isAdmin } from '@/lib/require-admin';

// Uploads are stored under this folder (see lib/cloudinary.js). Deletes are
// limited to it so this route can never touch other assets in the account.
const UPLOAD_FOLDER_PREFIX = 'orisun/';
const ALLOWED_RESOURCE_TYPES = ['image', 'video', 'raw'];

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
}

export async function POST(request) {
  if (!(await isAdmin())) return unauthorized();

  const formData = await request.formData().catch(() => null);
  const file = formData?.get('file');

  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const result = await uploadToCloudinary(buffer);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Upload failed. Try again.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!(await isAdmin())) return unauthorized();

  const body = await request.json().catch(() => null);
  const publicId = body?.publicId;
  const resourceType = body?.resourceType;

  if (typeof publicId !== 'string' || !publicId.startsWith(UPLOAD_FOLDER_PREFIX)) {
    return NextResponse.json({ error: 'Invalid file id.' }, { status: 400 });
  }
  if (resourceType !== undefined && !ALLOWED_RESOURCE_TYPES.includes(resourceType)) {
    return NextResponse.json({ error: 'Invalid resource type.' }, { status: 400 });
  }

  try {
    await deleteFromCloudinary(publicId, resourceType);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: 'Delete failed.' }, { status: 500 });
  }
}
