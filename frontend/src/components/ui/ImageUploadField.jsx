import { useEffect, useId, useRef, useState } from "react";
import ImageCropperModal from "./ImageCropperModal.jsx";

const DEFAULT_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ImageUploadField({
  id,
  label,
  value = null,
  onChange,
  aspectRatio = 1,
  outputWidth = 512,
  outputHeight = 512,
  maxSize = 4 * 1024 * 1024,
  acceptedTypes = DEFAULT_TYPES,
  helperText = "JPEG, PNG or WebP image.",
  buttonText = "Choose image",
  cropTitle = "Crop image",
  cropShape = "rectangle",
  allowFitWholeImage = false,
  required = false,
  disabled = false,
  preview = true,
  className = "",
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const inputRef = useRef(null);
  const [pendingFile, setPendingFile] = useState(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!value || !preview) {
      setPreviewUrl("");
      return undefined;
    }
    const url = URL.createObjectURL(value);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value, preview]);

  function selectFile(event) {
    const selected = event.target.files?.[0] || null;
    event.target.value = "";
    if (!selected) return;
    setError("");
    if (!acceptedTypes.includes(selected.type)) {
      setError("Choose a JPEG, PNG or WebP image.");
      return;
    }
    if (selected.size > maxSize) {
      setError(`The selected image must be ${Math.round(maxSize / 1024 / 1024)} MB or smaller.`);
      return;
    }
    setPendingFile(selected);
  }

  function finishCrop(croppedFile) {
    if (croppedFile.size > maxSize) {
      setError(`The cropped image is larger than ${Math.round(maxSize / 1024 / 1024)} MB. Reduce the image details or choose a smaller source image.`);
      setPendingFile(null);
      return;
    }
    onChange?.(croppedFile);
    setPendingFile(null);
    setError("");
  }

  function clearSelection() {
    onChange?.(null);
    setError("");
  }

  return (
    <div className={`image-upload-field ${className}`.trim()}>
      {label && <label className="image-upload-field__label" htmlFor={inputId}>{label}{required && <strong aria-hidden="true"> *</strong>}</label>}
      <div className="image-upload-field__row">
        {preview && previewUrl && <img className={`image-upload-field__preview ${cropShape === "circle" ? "image-upload-field__preview--circle" : aspectRatio > 1 ? "image-upload-field__preview--landscape" : ""}`.trim()} src={previewUrl} alt="Selected image preview" />}
        <div className="image-upload-field__actions">
          <input
            ref={inputRef}
            id={inputId}
            className="image-upload-field__input"
            type="file"
            accept={acceptedTypes.join(",")}
            onChange={selectFile}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
          />
          <button type="button" className="image-upload-button" onClick={() => inputRef.current?.click()} disabled={disabled}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4m-4 4 4-4 4 4"/><path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2"/></svg>
            <span>{value ? "Replace image" : buttonText}</span>
          </button>
          {value && <button type="button" className="image-upload-clear" onClick={clearSelection} disabled={disabled}>Remove selected image</button>}
          <small>{value ? value.name : helperText}</small>
        </div>
      </div>
      {error && <p className="image-upload-field__error" role="alert">{error}</p>}
      {pendingFile && (
        <ImageCropperModal
          file={pendingFile}
          aspectRatio={aspectRatio}
          outputWidth={outputWidth}
          outputHeight={outputHeight}
          cropShape={cropShape}
          allowFitWholeImage={allowFitWholeImage}
          title={cropTitle}
          onCancel={() => setPendingFile(null)}
          onChooseAnother={() => {
            setPendingFile(null);
            inputRef.current?.click();
          }}
          onComplete={finishCrop}
        />
      )}
    </div>
  );
}
