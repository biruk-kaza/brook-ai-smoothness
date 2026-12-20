import React, { useRef, useState } from 'react';
import { ImageUp, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const BUCKET = 'site-images';
const MAX_BYTES = 3 * 1024 * 1024;

interface Props {
  value: string;
  onChange: (url: string) => void;
  /** square preview, in px */
  size?: number;
}

/** Upload an image to Supabase Storage, or paste an address. Shows a preview. */
export const ImageField: React.FC<Props> = ({ value, onChange, size = 72 }) => {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const hasImage = value && !value.endsWith('placeholder.svg');

  const upload = async (file: File) => {
    if (!file.type.startsWith('image/')) return toast.error('Choose an image file (PNG, JPG, WebP or SVG).');
    if (file.size > MAX_BYTES) return toast.error('That image is larger than 3 MB. Resize it and try again.');
    setBusy(true);
    try {
      const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '');
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, file, { cacheControl: '31536000', upsert: false });
      if (error) throw error;
      onChange(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
      toast.success('Image uploaded. Remember to save.');
    } catch (e) {
      console.error(e);
      toast.error('Upload failed. Run supabase-editable-content.sql once so the image storage exists, or paste an image address instead.');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  };

  return (
    <div className="flex items-start gap-3">
      <div
        className="grid shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-secondary/50 text-xs text-muted-foreground"
        style={{ width: size, height: size }}
      >
        {hasImage ? <img src={value} alt="" className="h-full w-full object-cover" /> : 'No image'}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? <Loader2 className="mr-2 size-4 animate-spin" /> : <ImageUp className="mr-2 size-4" />}
            Upload image
          </Button>
          {hasImage && (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange('')}>
              <X className="mr-1 size-4" /> Remove
            </Button>
          )}
        </div>
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="or paste an image address (https://…)" className="h-9 text-xs" />
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </div>
    </div>
  );
};
