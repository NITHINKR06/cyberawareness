import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface UploadDropzoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  title?: string;
  subtitle?: string;
  maxFiles?: number;
  maxSizeMb?: number;
}

export function UploadDropzone({
  files,
  onFilesChange,
  title = 'Add screenshots',
  subtitle = 'Payment screen, chat, or SMS. Crop or blur phone numbers and OTPs before uploading.',
  maxFiles = 5,
  maxSizeMb = 5,
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter(
      (f) =>
        (f.type === 'image/png' || f.type === 'image/jpeg' || f.type === 'image/webp') &&
        f.size <= maxSizeMb * 1024 * 1024
    );
    onFilesChange([...files, ...valid].slice(0, maxFiles));
  };

  const removeAt = (idx: number) => {
    onFilesChange(files.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-[18px] p-5 flex flex-col gap-1.5 cursor-pointer transition-colors walrus-focus ${
          dragging
            ? 'border-accent bg-sky text-sky-ink dark:border-accent-dark dark:bg-sky-dark dark:text-sky-ink-dark'
            : 'border-border bg-surface hover:bg-ground/60 dark:border-line-dark dark:bg-surface-dark'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
        <span className="text-[15px] font-semibold">
          {dragging ? 'Drop to upload' : title}
        </span>
        <span className="text-[13px] text-secondary dark:text-secondary-dark">
          {subtitle}
        </span>
      </div>

      {files.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {files.map((file, idx) => (
            <div
              key={`${file.name}-${idx}`}
              className="relative w-16 h-16 rounded-input bg-ground overflow-hidden flex items-center justify-center text-[11px] text-secondary dark:bg-surface-dark"
            >
              {previewUrls[idx] && (
                <img
                  src={previewUrls[idx]}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => removeAt(idx)}
                aria-label={`Remove ${file.name}`}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-ink text-surface flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {files.length < maxFiles && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              aria-label="Add another screenshot"
              className="w-16 h-16 rounded-input border-2 border-dashed border-border flex items-center justify-center text-[20px] text-secondary hover:bg-ground dark:border-line-dark walrus-focus"
            >
              +
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default UploadDropzone;
