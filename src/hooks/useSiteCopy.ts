import { useCallback, useEffect, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { DEF_BY_KEY, type Bi } from '@/config/editable';

/**
 * Editable site copy.
 *
 * Values live in one table, public.site_content (key → jsonb value).
 * A key with no row, or a blank translation, falls back to the default in
 * src/config/editable.ts, so the site is never empty.
 */
type Stored = Record<string, unknown>;
const QUERY_KEY = ['site-content'];

// The generated Supabase types do not know about this table yet.
const table = () => supabase.from('site_content' as never) as any; // eslint-disable-line @typescript-eslint/no-explicit-any

export const useSiteContentRows = () =>
  useQuery<Stored>({
    queryKey: QUERY_KEY,
    staleTime: 60_000,
    placeholderData: {},
    queryFn: async () => {
      if (!isSupabaseConfigured) return {};
      try {
        const { data, error } = await table().select('key,value');
        if (error || !data) return {};
        return Object.fromEntries((data as { key: string; value: unknown }[]).map((r) => [r.key, r.value]));
      } catch {
        return {};
      }
    },
  });

/** Mount once near the app root so edits made in /admin appear live everywhere. */
export const useSiteContentRealtime = () => {
  const qc = useQueryClient();
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('site-content-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'site_content' }, () =>
        qc.invalidateQueries({ queryKey: QUERY_KEY }),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [qc]);
};

const filled = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

export const useCopy = () => {
  const { language } = useLanguage();
  const { data } = useSiteContentRows();
  const stored = useMemo<Stored>(() => data ?? {}, [data]);

  /** Both languages of a text field, each falling back to its own default. */
  const bi = useCallback(
    (key: string): Bi => {
      const def = DEF_BY_KEY[key];
      if (!def || (def.kind !== 'text' && def.kind !== 'textarea')) {
        if (import.meta.env.DEV) console.warn(`useCopy: "${key}" is not a text field in editable.ts`);
        return { en: '', am: '' };
      }
      const v = stored[key] as Partial<Bi> | undefined;
      return { en: filled(v?.en) ? v!.en! : def.default.en, am: filled(v?.am) ? v!.am! : def.default.am };
    },
    [stored],
  );

  /** Text in the visitor's language. */
  const c = useCallback((key: string) => bi(key)[language], [bi, language]);

  /** A single-value field (phone number, image URL …). */
  const plain = useCallback(
    (key: string): string => {
      const def = DEF_BY_KEY[key];
      const fallback = def && (def.kind === 'plain' || def.kind === 'image') ? def.default : '';
      const v = stored[key];
      // an image field may be deliberately empty; the default for it is empty too
      return filled(v) ? v : fallback;
    },
    [stored],
  );

  const on = useCallback(
    (key: string): boolean => {
      const def = DEF_BY_KEY[key];
      const v = stored[key];
      if (typeof v === 'boolean') return v;
      return def && def.kind === 'toggle' ? def.default : false;
    },
    [stored],
  );

  /** A list. An explicit empty list is respected, so items can be removed. */
  const list = useCallback(
    <T = Record<string, any>>(key: string): T[] => { // eslint-disable-line @typescript-eslint/no-explicit-any
      const def = DEF_BY_KEY[key];
      const v = stored[key];
      if (Array.isArray(v)) return v as T[];
      return def && def.kind === 'list' ? (def.default as T[]) : [];
    },
    [stored],
  );

  /** Pick the visitor's language from a bilingual list value, falling back to the other one. */
  const pick = useCallback(
    (v?: Partial<Bi> | null): string => (v ? v[language] || v.en || v.am || '' : ''),
    [language],
  );

  return { c, bi, plain, on, list, pick, language };
};

/** Digits only, for wa.me links. */
export const whatsappLink = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

export const useSaveContent = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ upserts, deletes }: { upserts: { key: string; value: unknown }[]; deletes: string[] }) => {
      if (upserts.length) {
        const now = new Date().toISOString();
        const { error } = await table().upsert(upserts.map((u) => ({ key: u.key, value: u.value, updated_at: now })));
        if (error) throw error;
      }
      if (deletes.length) {
        const { error } = await table().delete().in('key', deletes);
        if (error) throw error;
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  });
};
