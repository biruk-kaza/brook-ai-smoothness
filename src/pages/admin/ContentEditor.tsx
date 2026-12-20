import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ExternalLink, Plus, RotateCcw, Save, Search, Trash2, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { EDITABLE_GROUPS, type EditableDef, type ListField } from '@/config/editable';
import { useSiteContentRows, useSaveContent } from '@/hooks/useSiteCopy';
import { ImageField } from './ImageField';

type Value = unknown;
const same = (a: Value, b: Value) => JSON.stringify(a) === JSON.stringify(b);

/** What the site is showing for a field right now: the saved value, or the default. */
const effective = (def: EditableDef, stored: Record<string, Value>): Value => {
  const v = stored[def.key];
  if (v === undefined || v === null) return def.default;
  if (def.kind === 'text' || def.kind === 'textarea') {
    const bi = v as { en?: string; am?: string };
    return { en: bi.en?.trim() ? bi.en : def.default.en, am: bi.am?.trim() ? bi.am : def.default.am };
  }
  return v;
};

const emptyItem = (fields: ListField[]) =>
  Object.fromEntries(fields.map((f) => [f.key, f.bilingual ? { en: '', am: '' } : '']));

// ---------- field editors ----------

const Pair: React.FC<{
  label: string;
  value: { en: string; am: string };
  onChange: (v: { en: string; am: string }) => void;
  multiline?: boolean;
}> = ({ label, value, onChange, multiline }) => {
  const Field = multiline ? Textarea : Input;
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">{label} · English</Label>
        <Field value={value.en} onChange={(e) => onChange({ ...value, en: e.target.value })} {...(multiline ? { rows: 3 } : {})} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">{label} · አማርኛ</Label>
        <Field lang="am" value={value.am} onChange={(e) => onChange({ ...value, am: e.target.value })} {...(multiline ? { rows: 3 } : {})} />
      </div>
    </div>
  );
};

const ListEditor: React.FC<{
  def: Extract<EditableDef, { kind: 'list' }>;
  value: Record<string, any>[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  onChange: (v: Record<string, any>[]) => void; // eslint-disable-line @typescript-eslint/no-explicit-any
}> = ({ def, value, onChange }) => {
  const move = (i: number, d: -1 | 1) => {
    const next = [...value];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const patch = (i: number, key: string, v: Value) => onChange(value.map((it, idx) => (idx === i ? { ...it, [key]: v } : it)));

  return (
    <div className="space-y-3">
      {value.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          Nothing here yet, so this block is hidden on the site. Add the first {def.itemLabel.toLowerCase()} below.
        </p>
      )}
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm font-medium">{def.itemLabel} {i + 1}</p>
            <div className="flex items-center gap-1">
              <Button type="button" variant="ghost" size="icon" className="size-8" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp className="size-4" /></Button>
              <Button type="button" variant="ghost" size="icon" className="size-8" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown className="size-4" /></Button>
              <Button type="button" variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" onClick={() => onChange(value.filter((_, idx) => idx !== i))} aria-label="Remove"><Trash2 className="size-4" /></Button>
            </div>
          </div>
          <div className="space-y-3">
            {def.fields.map((f) =>
              f.bilingual ? (
                <Pair key={f.key} label={f.label} multiline={f.multiline} value={(item[f.key] as { en: string; am: string }) ?? { en: '', am: '' }} onChange={(v) => patch(i, f.key, v)} />
              ) : (
                <div key={f.key} className="space-y-1.5 md:max-w-xs">
                  <Label className="text-xs text-muted-foreground">{f.label}</Label>
                  <Input value={(item[f.key] as string) ?? ''} onChange={(e) => patch(i, f.key, e.target.value)} />
                </div>
              ),
            )}
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => onChange([...value, emptyItem(def.fields)])}>
        <Plus className="mr-2 size-4" /> Add {def.itemLabel.toLowerCase()}
      </Button>
    </div>
  );
};

const FieldEditor: React.FC<{ def: EditableDef; value: Value; onChange: (v: Value) => void }> = ({ def, value, onChange }) => {
  switch (def.kind) {
    case 'text':
    case 'textarea':
      return <Pair label={def.label} multiline={def.kind === 'textarea'} value={value as { en: string; am: string }} onChange={onChange} />;
    case 'plain':
      return (
        <div className="space-y-1.5 md:max-w-sm">
          <Input value={value as string} placeholder={def.placeholder} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
    case 'image':
      return <ImageField value={value as string} onChange={onChange} />;
    case 'toggle':
      return (
        <div className="flex items-center gap-3">
          <Switch checked={value as boolean} onCheckedChange={onChange} id={def.key} />
          <Label htmlFor={def.key} className="text-sm">{(value as boolean) ? 'On' : 'Off'}</Label>
        </div>
      );
    case 'list':
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return <ListEditor def={def} value={value as Record<string, any>[]} onChange={onChange} />;
  }
};

// ---------- the editor ----------

export const ContentEditor: React.FC = () => {
  const { data: stored = {}, isLoading } = useSiteContentRows();
  const save = useSaveContent();
  const [drafts, setDrafts] = useState<Record<string, Value>>({});
  const [query, setQuery] = useState('');

  // What each field would show if nothing were unsaved.
  const baseline = useMemo(() => {
    const out: Record<string, Value> = {};
    EDITABLE_GROUPS.forEach((g) => g.fields.forEach((d) => (out[d.key] = effective(d, stored))));
    return out;
  }, [stored]);

  const value = (d: EditableDef) => (d.key in drafts ? drafts[d.key] : baseline[d.key]);
  const dirtyKeys = Object.keys(drafts).filter((k) => !same(drafts[k], baseline[k]));

  // Drop drafts that now match what is saved (for example right after saving).
  useEffect(() => {
    setDrafts((prev) => {
      const next = Object.fromEntries(Object.entries(prev).filter(([k, v]) => !same(v, baseline[k])));
      return Object.keys(next).length === Object.keys(prev).length ? prev : next;
    });
  }, [baseline]);

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirtyKeys.length) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirtyKeys.length]);

  const setValue = (d: EditableDef, v: Value) => setDrafts((p) => ({ ...p, [d.key]: v }));
  const resetField = (d: EditableDef) => setDrafts((p) => ({ ...p, [d.key]: d.default }));

  const handleSave = async () => {
    const upserts: { key: string; value: Value }[] = [];
    const deletes: string[] = [];
    for (const key of dirtyKeys) {
      const def = EDITABLE_GROUPS.flatMap((g) => g.fields).find((d) => d.key === key)!;
      // Back to the default → remove the saved row so future default changes still apply.
      // Lists: ignore items left completely blank.
      const draft =
        def.kind === 'list'
          ? (drafts[key] as Record<string, unknown>[]).filter((item) =>
              Object.values(item).some((v) => (typeof v === 'string' ? v.trim() : Object.values(v as object).some((x) => String(x).trim()))),
            )
          : drafts[key];
      if (same(draft, def.default)) deletes.push(key);
      else upserts.push({ key, value: draft });
    }
    try {
      await save.mutateAsync({ upserts, deletes });
      setDrafts({});
      toast.success(`Saved ${dirtyKeys.length} change${dirtyKeys.length === 1 ? '' : 's'}`);
    } catch (e) {
      console.error(e);
      toast.error('Could not save. Your account may not have the admin role yet. Run supabase-editable-content.sql, then try again.');
    }
  };

  const q = query.trim().toLowerCase();
  const matches = (d: EditableDef) =>
    !q ||
    d.label.toLowerCase().includes(q) ||
    JSON.stringify(baseline[d.key]).toLowerCase().includes(q);

  const groups = EDITABLE_GROUPS.map((g) => ({ ...g, visible: g.fields.filter(matches) })).filter((g) => g.visible.length);

  if (isLoading) return <div className="py-8 text-center text-muted-foreground">Loading…</div>;

  return (
    <div className="space-y-6 pb-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Page text</h2>
          <p className="mt-1 max-w-[60ch] text-sm text-muted-foreground">
            Every piece of wording that is not in another tab. Change it in English and Amharic, then save. If a language is left blank the site shows the original wording.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a word or label" className="pl-9" aria-label="Find text to edit" />
        </div>
      </div>

      {groups.length === 0 && <p className="text-sm text-muted-foreground">Nothing matches “{query}”.</p>}

      <Accordion type="multiple" defaultValue={q ? groups.map((g) => g.id) : ['site']} key={q ? 'search' : 'browse'} className="space-y-3">
        {groups.map((g) => {
          const dirtyHere = g.fields.filter((d) => dirtyKeys.includes(d.key)).length;
          return (
            <AccordionItem key={g.id} value={g.id} className="rounded-2xl border border-border bg-card px-5">
              <AccordionTrigger className="py-5 hover:no-underline">
                <div className="flex flex-1 items-center gap-3 pr-3 text-left">
                  <div className="min-w-0">
                    <p className="font-medium">{g.title}</p>
                    <p className="mt-0.5 text-xs font-normal text-muted-foreground">{g.description}</p>
                  </div>
                  {dirtyHere > 0 && <span className="ml-auto shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">{dirtyHere} unsaved</span>}
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-8 pb-6">
                {g.path && (
                  <a href={g.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    <ExternalLink className="size-3.5" /> See this page on the site
                  </a>
                )}
                {g.visible.map((d) => {
                  const changedFromDefault = !same(value(d), d.default);
                  return (
                    <div key={d.key} className="space-y-3 border-t border-border pt-6 first:border-0 first:pt-0">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium">{d.label}</p>
                          {d.hint && <p className="mt-0.5 text-xs text-muted-foreground">{d.hint}</p>}
                        </div>
                        {changedFromDefault && (
                          <Button type="button" variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={() => resetField(d)}>
                            <RotateCcw className="mr-1.5 size-3.5" /> Use original
                          </Button>
                        )}
                      </div>
                      <FieldEditor def={d} value={value(d)} onChange={(v) => setValue(d, v)} />
                    </div>
                  );
                })}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {dirtyKeys.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
          <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3">
            <p className="text-sm"><span className="font-medium">{dirtyKeys.length}</span> unsaved change{dirtyKeys.length === 1 ? '' : 's'}</p>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setDrafts({})} disabled={save.isPending}><Undo2 className="mr-2 size-4" /> Discard</Button>
              <Button onClick={handleSave} disabled={save.isPending}><Save className="mr-2 size-4" /> {save.isPending ? 'Saving…' : 'Save changes'}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
