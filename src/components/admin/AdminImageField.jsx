import React, { useRef, useState } from 'react';
import { Upload, Loader2, Image as ImageIcon, X } from 'lucide-react';

/**
 * Reusable image field for the Zavyora Admin Portal.
 * Supports pasting an external/local image URL OR uploading an image directly
 * to /api/upload.php (JPG, PNG, WEBP, GIF, up to 5 MB).
 */
export default function AdminImageField({
  label = 'Image URL',
  value = '',
  onChange,
  token,
  placeholder = 'https://... or /uploads/...',
  compact = false,
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload.php', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Image upload failed');
      }
      onChange(json.url);
    } catch (err) {
      setError(err.message || 'Upload failed. Ensure you are on the live server.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
          {label}
        </label>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00A7E1]/15 hover:bg-[#00A7E1]/25 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Image</span>
            </>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`${
            compact ? 'w-12 h-12 rounded-full' : 'w-20 h-14 rounded-xl'
          } shrink-0 bg-slate-900/90 border border-slate-800 overflow-hidden flex items-center justify-center`}
        >
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-slate-600" />
          )}
        </div>

        <div className="relative flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3.5 py-2.5 pr-9 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-2 focus:ring-[#00A7E1]/20 transition-all"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear image URL"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
