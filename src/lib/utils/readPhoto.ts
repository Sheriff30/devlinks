import { PHOTO } from '@constants';

export type PhotoProblem = 'type' | 'size';

/** A PNG or JPG, cut to a square and made small enough to keep. Rejects with what is wrong with it. */
export const readPhoto = async (file: File): Promise<string> => {
  const wrong = (problem: PhotoProblem) => Promise.reject(new Error(problem));
  if (!['image/png', 'image/jpeg'].includes(file.type)) return wrong('type');
  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture) return wrong('type');
  const { width, height } = picture;
  if (width > PHOTO.largest || height > PHOTO.largest) return wrong('size');

  const side = Math.min(width, height);
  const canvas = document.createElement('canvas');
  canvas.width = PHOTO.kept;
  canvas.height = PHOTO.kept;
  const context = canvas.getContext('2d');
  if (!context) return wrong('type');
  // A see-through PNG lands on white, not on black.
  context.fillStyle = 'white';
  context.fillRect(0, 0, PHOTO.kept, PHOTO.kept);
  context.drawImage(picture, (width - side) / 2, (height - side) / 2, side, side, 0, 0, PHOTO.kept, PHOTO.kept);
  picture.close();
  return canvas.toDataURL('image/jpeg', 0.82);
};
