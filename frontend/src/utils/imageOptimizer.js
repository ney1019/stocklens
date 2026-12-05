/**
 * Optimiza localmente una imagen antes de subirla usando únicamente APIs nativas del navegador.
 * Redimensiona proporcionalmente al máximo indicado y convierte a JPEG.
 *
 * @param {File} file - Archivo de imagen original seleccionado o capturado.
 * @param {number} maxDimension - Dimensión máxima (ancho o alto) en píxeles.
 * @param {number} calidad - Calidad JPEG entre 0 y 1.
 * @returns {Promise<File>} Archivo JPEG optimizado listo para FormData.
 */
export function optimizarImagenLocal(file, maxDimension = 640, calidad = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('El archivo proporcionado no es una imagen válida.'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('No se pudo inicializar el contexto 2D del canvas.'));
        return;
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('No se pudo comprimir la imagen en formato JPEG.'));
            return;
          }
          const nombreBase = (file.name || 'captura').replace(/\.[^/.]+$/, '');
          const archivoOptimizado = new File([blob], `${nombreBase}.jpg`, {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });
          resolve(archivoOptimizado);
        },
        'image/jpeg',
        calidad
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('No se pudo cargar la imagen para optimizarla.'));
    };

    img.src = objectUrl;
  });
}
