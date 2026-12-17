export const PHOTO_LIMITS = Object.freeze({
  maxFiles: 3,
  maxFileBytes: 1024 * 1024,
  maxTotalBytes: 2 * 1024 * 1024,
  maxDimension: 1280,
  acceptedTypes: new Set(['image/jpeg', 'image/png', 'image/webp']),
});

function dataUrlByteSize(dataUrl) {
  const base64 = dataUrl.split(',')[1] ?? '';
  return Math.ceil((base64.length * 3) / 4);
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Formato de imagen no válido'));
    };
    image.src = url;
  });
}

async function resizePhoto(file) {
  const image = await loadImage(file);
  const scale = Math.min(
    1,
    PHOTO_LIMITS.maxDimension / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext('2d');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);

  return canvas.toDataURL('image/jpeg', 0.78);
}

export async function preparePhotos(files, existingPhotos = []) {
  const errors = [];
  const photos = [...existingPhotos];
  let totalBytes = photos.reduce(
    (total, photo) => total + dataUrlByteSize(photo.src),
    0,
  );

  for (const file of files) {
    if (photos.length >= PHOTO_LIMITS.maxFiles) {
      errors.push(`Solo se permiten ${PHOTO_LIMITS.maxFiles} fotografías por elemento.`);
      break;
    }

    if (!PHOTO_LIMITS.acceptedTypes.has(file.type)) {
      errors.push(`${file.name}: formato no admitido.`);
      continue;
    }

    if (file.size > PHOTO_LIMITS.maxFileBytes) {
      errors.push(`${file.name}: supera 1 MB.`);
      continue;
    }

    try {
      const src = await resizePhoto(file);
      const bytes = dataUrlByteSize(src);

      if (totalBytes + bytes > PHOTO_LIMITS.maxTotalBytes) {
        errors.push(`${file.name}: excede el límite total de 2 MB.`);
        continue;
      }

      photos.push({
        id: globalThis.crypto.randomUUID(),
        src,
        alt: file.name,
      });
      totalBytes += bytes;
    } catch {
      errors.push(`${file.name}: no pudo procesarse.`);
    }
  }

  return { photos, errors, totalBytes };
}
