'use client';

import { useRef, useState, DragEvent, ChangeEvent } from 'react';
import Image from 'next/image';
import { Upload, X, ImageIcon } from 'lucide-react';
import { createSupabaseBrowser } from '@/lib/supabase/browser';

interface ImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
}

export default function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (!fileArray.length) return;

    setUploading(true);
    setUploadError('');
    const supabase = createSupabaseBrowser();
    const uploaded: string[] = [];

    for (const file of fileArray) {
      const ext = file.name.split('.').pop() ?? 'jpg';
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error } = await supabase.storage
        .from('product-images')
        .upload(filename, file, { cacheControl: '3600', upsert: false });

      if (error) {
        setUploadError(`Error subiendo ${file.name}: ${error.message}`);
        continue;
      }

      const { data } = supabase.storage
        .from('product-images')
        .getPublicUrl(filename);

      uploaded.push(data.publicUrl);
    }

    onChange([...value, ...uploaded]);
    setUploading(false);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    await uploadFiles(e.dataTransfer.files);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) await uploadFiles(e.target.files);
    e.target.value = '';
  };

  const removeImage = (url: string) => {
    onChange(value.filter((u) => u !== url));
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors duration-150 ${
          dragging
            ? 'border-tierra-500 bg-tierra-50'
            : 'border-tierra-200 hover:border-tierra-400 hover:bg-tierra-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-6 border-2 border-tierra-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-tierra-500">Subiendo imágenes…</p>
          </div>
        ) : (
          <>
            <div className="w-10 h-10 rounded-full bg-tierra-100 flex items-center justify-center">
              <Upload size={18} className="text-tierra-500" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-tierra-600">
                Arrastra imágenes aquí o haz clic para seleccionar
              </p>
              <p className="text-xs text-tierra-400 mt-0.5">PNG, JPG, WebP — máx. 5 MB cada una</p>
            </div>
          </>
        )}
      </div>

      {uploadError && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {uploadError}
        </p>
      )}

      {/* Preview grid */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {value.map((url) => (
            <div key={url} className="relative group aspect-square rounded-lg overflow-hidden border border-tierra-100 bg-tierra-50">
              <Image
                src={url}
                alt="Imagen del producto"
                fill
                className="object-cover"
                sizes="120px"
              />
              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                aria-label="Eliminar imagen"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {value.length === 0 && (
        <div className="flex items-center gap-2 text-xs text-tierra-400">
          <ImageIcon size={14} />
          <span>No hay imágenes aún</span>
        </div>
      )}
    </div>
  );
}
