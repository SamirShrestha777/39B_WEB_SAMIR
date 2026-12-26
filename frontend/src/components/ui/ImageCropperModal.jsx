import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const STAGE_WIDTH = 520;
const STAGE_HEIGHT = 420;
const MAX_CROP_WIDTH = 480;
const MAX_CROP_HEIGHT = 360;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const FIT_BACKGROUND = "#eef2ef";

function getCropRect(aspectRatio) {
  const width = Math.min(MAX_CROP_WIDTH, MAX_CROP_HEIGHT * aspectRatio);
  const height = width / aspectRatio;
  return {
    x: (STAGE_WIDTH - width) / 2,
    y: (STAGE_HEIGHT - height) / 2,
    width,
    height,
  };
}

function getMetrics(image, zoom, rect, fitWholeImage) {
  const widthScale = rect.width / image.naturalWidth;
  const heightScale = rect.height / image.naturalHeight;
  const baseScale = fitWholeImage
    ? Math.min(widthScale, heightScale)
    : Math.max(widthScale, heightScale);
  const drawWidth = image.naturalWidth * baseScale * zoom;
  const drawHeight = image.naturalHeight * baseScale * zoom;

  return {
    drawWidth,
    drawHeight,
    baseLeft: rect.x + (rect.width - drawWidth) / 2,
    baseTop: rect.y + (rect.height - drawHeight) / 2,
    maxPanX: fitWholeImage ? 0 : Math.max(0, (drawWidth - rect.width) / 2),
    maxPanY: fitWholeImage ? 0 : Math.max(0, (drawHeight - rect.height) / 2),
  };
}

function clampPan(pan, metrics) {
  return {
    x: Math.min(metrics.maxPanX, Math.max(-metrics.maxPanX, pan.x)),
    y: Math.min(metrics.maxPanY, Math.max(-metrics.maxPanY, pan.y)),
  };
}

function drawCropWindow(context, cropRect, cropShape) {
  context.save();
  context.fillStyle = "rgba(4, 10, 7, 0.66)";
  context.beginPath();
  context.rect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  if (cropShape === "circle") {
    context.ellipse(
      cropRect.x + cropRect.width / 2,
      cropRect.y + cropRect.height / 2,
      cropRect.width / 2,
      cropRect.height / 2,
      0,
      0,
      Math.PI * 2,
    );
  } else {
    context.rect(cropRect.x, cropRect.y, cropRect.width, cropRect.height);
  }
  context.fill("evenodd");
  context.restore();

  context.save();
  context.strokeStyle = "rgba(255,255,255,.96)";
  context.lineWidth = 2;
  context.beginPath();
  if (cropShape === "circle") {
    context.ellipse(
      cropRect.x + cropRect.width / 2,
      cropRect.y + cropRect.height / 2,
      cropRect.width / 2,
      cropRect.height / 2,
      0,
      0,
      Math.PI * 2,
    );
  } else {
    context.rect(cropRect.x, cropRect.y, cropRect.width, cropRect.height);
  }
  context.stroke();
  context.restore();
}

function clampZoom(value) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

function pointerDistance(first, second) {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

export default function ImageCropperModal({
  file,
  aspectRatio = 1,
  outputWidth = 512,
  outputHeight = 512,
  cropShape = "rectangle",
  allowFitWholeImage = false,
  title = "Adjust your image",
  onCancel,
  onChooseAnother,
  onComplete,
}) {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const pointersRef = useRef(new Map());
  const gestureRef = useRef(null);
  const [imageReady, setImageReady] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fitWholeImage, setFitWholeImage] = useState(false);
  const [error, setError] = useState("");
  const cropRect = useMemo(() => getCropRect(aspectRatio), [aspectRatio]);

  useEffect(() => {
    let cancelled = false;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      imageRef.current = image;
      setImageReady(true);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setFitWholeImage(false);
      setError("");
    };
    image.onerror = () => {
      if (!cancelled) setError("This image could not be opened. Try another image.");
    };
    image.src = objectUrl;
    return () => {
      cancelled = true;
      URL.revokeObjectURL(objectUrl);
      imageRef.current = null;
      pointersRef.current.clear();
      gestureRef.current = null;
    };
  }, [file]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image || !imageReady) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    context.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
    context.fillStyle = FIT_BACKGROUND;
    context.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);

    const metrics = getMetrics(image, zoom, cropRect, fitWholeImage);
    const safePan = clampPan(pan, metrics);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(
      image,
      metrics.baseLeft + safePan.x,
      metrics.baseTop + safePan.y,
      metrics.drawWidth,
      metrics.drawHeight,
    );
    drawCropWindow(context, cropRect, cropShape);
  }, [imageReady, cropRect, cropShape, zoom, pan, fitWholeImage]);

  const changeZoom = useCallback((nextValue) => {
    if (!imageRef.current || fitWholeImage) return;
    const nextZoom = clampZoom(nextValue);
    const metrics = getMetrics(imageRef.current, nextZoom, cropRect, false);
    setPan((current) => clampPan(current, metrics));
    setZoom(nextZoom);
  }, [cropRect, fitWholeImage]);

  function startPointer(event) {
    if (!imageReady || fitWholeImage) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const pointers = pointersRef.current;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size >= 2) {
      const [first, second] = [...pointers.values()].slice(0, 2);
      gestureRef.current = {
        type: "pinch",
        startDistance: Math.max(1, pointerDistance(first, second)),
        startZoom: zoom,
        startPan: pan,
      };
    } else {
      gestureRef.current = {
        type: "drag",
        pointerId: event.pointerId,
        lastX: event.clientX,
        lastY: event.clientY,
      };
    }
  }

  function movePointer(event) {
    const pointers = pointersRef.current;
    if (!pointers.has(event.pointerId) || fitWholeImage) return;
    event.preventDefault();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const gesture = gestureRef.current;
    if (!gesture || !imageRef.current) return;

    if (pointers.size >= 2 && gesture.type === "pinch") {
      const [first, second] = [...pointers.values()].slice(0, 2);
      const currentDistance = pointerDistance(first, second);
      const nextZoom = clampZoom(gesture.startZoom * (currentDistance / gesture.startDistance));
      const metrics = getMetrics(imageRef.current, nextZoom, cropRect, false);
      setZoom(nextZoom);
      setPan(clampPan(gesture.startPan, metrics));
      return;
    }

    if (gesture.type === "drag" && gesture.pointerId === event.pointerId) {
      const rect = canvasRef.current.getBoundingClientRect();
      const deltaX = ((event.clientX - gesture.lastX) * STAGE_WIDTH) / rect.width;
      const deltaY = ((event.clientY - gesture.lastY) * STAGE_HEIGHT) / rect.height;
      gesture.lastX = event.clientX;
      gesture.lastY = event.clientY;
      const metrics = getMetrics(imageRef.current, zoom, cropRect, false);
      setPan((current) => clampPan({ x: current.x + deltaX, y: current.y + deltaY }, metrics));
    }
  }

  function stopPointer(event) {
    const pointers = pointersRef.current;
    pointers.delete(event.pointerId);
    if (pointers.size >= 2) {
      const [first, second] = [...pointers.values()].slice(0, 2);
      gestureRef.current = {
        type: "pinch",
        startDistance: Math.max(1, pointerDistance(first, second)),
        startZoom: zoom,
        startPan: pan,
      };
    } else if (pointers.size === 1) {
      const [remainingId, remaining] = [...pointers.entries()][0];
      gestureRef.current = { type: "drag", pointerId: remainingId, lastX: remaining.x, lastY: remaining.y };
    } else {
      gestureRef.current = null;
    }
  }

  function handleWheel(event) {
    if (fitWholeImage || !imageReady) return;
    event.preventDefault();
    changeZoom(zoom + (event.deltaY < 0 ? 0.12 : -0.12));
  }

  function toggleFitWholeImage(event) {
    const enabled = event.target.checked;
    setFitWholeImage(enabled);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    pointersRef.current.clear();
    gestureRef.current = null;
  }

  async function confirmCrop() {
    const image = imageRef.current;
    if (!image) return;
    setError("");
    try {
      const output = document.createElement("canvas");
      output.width = outputWidth;
      output.height = outputHeight;
      const context = output.getContext("2d");
      if (!context) throw new Error("Image editing is unavailable in this browser.");

      const outputRect = { x: 0, y: 0, width: outputWidth, height: outputHeight };
      const metrics = getMetrics(image, zoom, outputRect, fitWholeImage);
      const scaleX = outputWidth / cropRect.width;
      const scaleY = outputHeight / cropRect.height;
      const safePan = fitWholeImage ? { x: 0, y: 0 } : clampPan(pan, getMetrics(image, zoom, cropRect, false));

      context.fillStyle = FIT_BACKGROUND;
      context.fillRect(0, 0, outputWidth, outputHeight);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(
        image,
        metrics.baseLeft + safePan.x * scaleX,
        metrics.baseTop + safePan.y * scaleY,
        metrics.drawWidth,
        metrics.drawHeight,
      );

      const blob = await new Promise((resolve, reject) => {
        output.toBlob(
          (result) => result ? resolve(result) : reject(new Error("Could not create the cropped image.")),
          "image/jpeg",
          0.92,
        );
      });
      const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
      const croppedFile = new File([blob], `${baseName}-cropped.jpg`, {
        type: "image/jpeg",
        lastModified: Date.now(),
      });
      onComplete(croppedFile, { fitWholeImage });
    } catch (cropError) {
      setError(cropError.message || "Could not crop this image.");
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div className="image-cropper-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="image-cropper" role="dialog" aria-modal="true" aria-labelledby="image-cropper-title">
        <header className="image-cropper__header">
          <div>
            <span className="eyebrow">Image editor</span>
            <h2 id="image-cropper-title">{title}</h2>
          </div>
          <button type="button" className="image-cropper__close" onClick={onCancel} aria-label="Close image editor">×</button>
        </header>

        <p className="image-cropper__hint">
          {fitWholeImage
            ? "The complete image will be kept inside the frame. Empty space is filled with a plain background."
            : "Move the photo to position it inside the frame. Drag, use the mouse wheel, pinch, or adjust the zoom controls."}
        </p>

        <div className="image-cropper__stage-wrap">
          <canvas
            ref={canvasRef}
            className={`image-cropper__canvas ${cropShape === "circle" ? "image-cropper__canvas--circle" : ""} ${imageReady ? "is-ready" : ""}`}
            width={STAGE_WIDTH}
            height={STAGE_HEIGHT}
            onPointerDown={startPointer}
            onPointerMove={movePointer}
            onPointerUp={stopPointer}
            onPointerCancel={stopPointer}
            onLostPointerCapture={stopPointer}
            onWheel={handleWheel}
            aria-label={cropShape === "circle" ? "Circular profile picture crop preview" : "Image crop preview"}
          />
          {!imageReady && <span className="image-cropper__loading">Preparing image…</span>}
        </div>

        {allowFitWholeImage && (
          <label className="image-cropper__fit-option">
            <input type="checkbox" checked={fitWholeImage} onChange={toggleFitWholeImage} disabled={!imageReady} />
            <span><strong>Fit whole image</strong><small>Keep the complete notice or document visible without cutting it.</small></span>
          </label>
        )}

        <div className="image-cropper__controls">
          <div className="image-cropper__zoom-label"><span>Zoom</span><strong>{Math.round(zoom * 100)}%</strong></div>
          <div className="image-cropper__zoom-row">
            <button type="button" className="image-cropper__zoom-button" onClick={() => changeZoom(zoom - 0.15)} disabled={!imageReady || fitWholeImage || zoom <= MIN_ZOOM} aria-label="Zoom out">−</button>
            <input
              aria-label="Image zoom"
              type="range"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step="0.01"
              value={zoom}
              onChange={(event) => changeZoom(Number(event.target.value))}
              disabled={!imageReady || fitWholeImage}
            />
            <button type="button" className="image-cropper__zoom-button" onClick={() => changeZoom(zoom + 0.15)} disabled={!imageReady || fitWholeImage || zoom >= MAX_ZOOM} aria-label="Zoom in">+</button>
          </div>
          <button type="button" className="image-cropper__reset" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); setFitWholeImage(false); }} disabled={!imageReady}>Reset position</button>
        </div>

        {error && <p className="image-cropper__error" role="alert">{error}</p>}
        <footer className="image-cropper__footer">
          <button type="button" className="button button--ghost" onClick={onCancel}>Cancel</button>
          <button type="button" className="button button--outline" onClick={onChooseAnother}>Choose another photo</button>
          <button type="button" className="button button--primary" onClick={confirmCrop} disabled={!imageReady}>Confirm</button>
        </footer>
      </section>
    </div>
  );
}
