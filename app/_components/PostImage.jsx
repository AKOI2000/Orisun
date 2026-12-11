'use client';

import Image from 'next/image';

// Cloudinary resizes and converts its own images on its CDN. Asking it
// directly (instead of routing through Next's /_next/image optimizer) avoids
// Next having to download the full-size original first - with ~1MB uploads
// that download could exceed the optimizer's timeout and show a broken image.
function cloudinaryLoader({ src, width }) {
  return src.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

function isCloudinaryUrl(src) {
  return (
    typeof src === 'string' &&
    src.startsWith('https://res.cloudinary.com/') &&
    src.includes('/upload/')
  );
}

// Drop-in replacement for next/image for post covers and uploads. Local
// images (e.g. the fallback cover) still go through Next's optimizer.
export default function PostImage(props) {
  return <Image {...props} loader={isCloudinaryUrl(props.src) ? cloudinaryLoader : undefined} />;
}
