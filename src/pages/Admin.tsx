import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Users,
  Phone,
  CreditCard,
  Plus,
  Trash2,
  Save,
  Home,
  Briefcase,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeft,
  ArrowRight,
  Star,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { AuthShell } from '@/components/AuthShell';
import { BrookLines } from '@/components/BrookLines';
import { BrookLogoMark, LanguageSegmentedControl } from '@/components/Navbar';
import {
  useTestimonials,
  useUpdateTestimonial,
  useCreateTestimonial,
  useDeleteTestimonial,
  useContactInfo,
  useUpdateContactInfo,
  usePricingPlans,
  useUpdatePricingPlan,
  useCreatePricingPlan,
  useDeletePricingPlan,
  Testimonial,
  ContactInfo,
  PricingPlan,
  useHomeContent,
  useUpdateHomeContent,
  HomeContent,
  useServicesContent,
  useUpdateServicesContent,
  useServiceItems,
  useUpdateServiceItem,
  useCreateServiceItem,
  useDeleteServiceItem,
  ServicesContent,
  ServiceItem,
  useAboutContent,
  useUpdateAboutContent,
  useTeamMembers,
  useUpdateTeamMember,
  useCreateTeamMember,
  useDeleteTeamMember,
  AboutContent,
  TeamMember,
} from '@/hooks/useSiteContent';

type TabKey = 'home' | 'services' | 'about' | 'testimonials' | 'contact' | 'pricing';

const ALLOWED_ADMIN_EMAILS = ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

const DashboardSkeleton: React.FC<{ rows?: number }> = ({ rows = 3 }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-5">
      <div className="h-7 w-48 animate-pulse bg-[var(--paper-2)]" />
      <div className="h-11 w-32 animate-pulse bg-[var(--paper-2)]" />
    </div>
    <div className="rule-list border-y border-[var(--hairline)]">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-5">
          <div className="space-y-2 flex-1">
            <div className="h-5 w-44 animate-pulse bg-[var(--paper-2)]" />
            <div className="h-4 w-72 max-w-full animate-pulse bg-[var(--paper-2)]" />
          </div>
          <div className="flex gap-2">
            <div className="h-11 w-16 animate-pulse bg-[var(--paper-2)]" />
            <div className="h-11 w-11 animate-pulse bg-[var(--paper-2)]" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="border-y border-[var(--hairline)] py-16 text-center">
    <BrookLines variant="empty" className="mb-6" />
    <h3 className="display-md text-[var(--ink)]">{title}</h3>
    <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-[var(--ink-2)]">{description}</p>
    <Button onClick={onAction} className="mt-6">
      <Plus strokeWidth={1.5} />
      {actionLabel}
    </Button>
  </div>
);

const FieldGroup: React.FC<{ id: string; label: string; children: React.ReactNode }> = ({
  id,
  label,
  children,
}) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-[14px] font-medium text-[var(--ink)]">
      {label}
    </Label>
    {children}
  </div>
);

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { session } = useAuth();
  const { t } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (session) {
    if (!session.user.email || !ALLOWED_ADMIN_EMAILS.includes(session.user.email)) {
      return (
        <AuthShell>
          <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-8 text-center">
            <span className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-[var(--error-soft)] text-[var(--error)]">
              <LogOut className="size-5" strokeWidth={1.5} />
            </span>
            <h1 className="display-md text-[var(--ink)]">
              {t({ en: 'Access denied', am: 'መዳረሻ ተከልክሏል' })}
            </h1>
            <p className="mt-3 text-[15px] text-[var(--ink-2)]">
              You are logged in as <span lang="en">{session.user.email}</span>, which does not have administrator access.
            </p>
            <Button variant="outline" size="lg" onClick={() => supabase.auth.signOut()} className="mt-8 w-full">
              {t({ en: 'Sign out', am: 'ውጣ' })}
            </Button>
          </div>
        </AuthShell>
      );
    }
    return null;
  }

  return (
    <AuthShell>
      <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-10">
        <div className="mb-8">
          <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--hairline)] bg-[var(--paper-2)] text-[var(--forest)]">
            <Lock className="size-4" strokeWidth={1.5} />
          </span>
          <h1 className="display-md text-[var(--ink)]">
            {t({ en: 'Admin access', am: 'የአስተዳዳሪ መግቢያ' })}
          </h1>
          <p className="mt-2 text-[15px] text-[var(--ink-2)]">
            {t({ en: 'Sign in with an authorized account to manage site content.', am: 'የጣቢያውን ይዘት ለማስተዳደር በተፈቀደ መለያ ይግቡ።' })}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <FieldGroup id="admin-email" label={t({ en: 'Email', am: 'ኢሜይል' })}>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              aria-invalid={!!error}
              required
            />
          </FieldGroup>
          <FieldGroup id="admin-password" label={t({ en: 'Password', am: 'የይለፍ ቃል' })}>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-invalid={!!error}
              required
            />
          </FieldGroup>
          {error && (
            <p role="alert" className="text-sm text-[var(--error)]">
              {error}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? t({ en: 'Signing in…', am: 'በመግባት ላይ…' }) : t({ en: 'Sign in', am: 'ይግቡ' })}
            {!loading && <ArrowRight />}
          </Button>
        </form>
      </div>
    </AuthShell>
  );
};

const TestimonialsTab: React.FC = () => {
  const { data: testimonials, isLoading } = useTestimonials();
  const updateMutation = useUpdateTestimonial();
  const createMutation = useCreateTestimonial();
  const deleteMutation = useDeleteTestimonial();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<Testimonial>>({});

  const startNew = () => {
    setEditingId(0);
    setFormData({ rating: 5, name: '', content_en: '', content_am: '', role_en: '', role_am: '' });
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setFormData(testimonial);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.content_en || !formData.content_am) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingId && editingId !== 0) {
        await updateMutation.mutateAsync(formData as Testimonial);
        toast.success('Testimonial updated');
      } else {
        await createMutation.mutateAsync({
          name: formData.name!,
          role_en: formData.role_en || '',
          role_am: formData.role_am || '',
          content_en: formData.content_en!,
          content_am: formData.content_am!,
          rating: formData.rating ?? 5,
        });
        toast.success('Testimonial created');
      }
      setEditingId(null);
      setFormData({});
    } catch (error) {
      console.error('Error saving testimonial:', error);
      toast.error('Failed to save testimonial');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      await deleteMutation.mutateAsync(id);
      toast.success('Testimonial deleted');
    }
  };

  if (isLoading) return <DashboardSkeleton rows={3} />;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-5">
        <div>
          <h2 className="display-md">Testimonials</h2>
          <p className="mt-1 text-sm text-[var(--ink-2)]">Client quotes shown on Home and Testimonials pages.</p>
        </div>
        <Button onClick={startNew}>
          <Plus strokeWidth={1.5} /> Add testimonial
        </Button>
      </div>

      {editingId !== null && (
        <div className="space-y-5 border border-[var(--hairline-strong)] bg-[var(--paper-2)]/50 p-6 rounded-[2px]">
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="t-name" label="Name">
              <Input
                id="t-name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="t-rating" label="Rating (1–5)">
              <Input
                id="t-rating"
                type="number"
                min={1}
                max={5}
                value={formData.rating !== undefined ? formData.rating : 5}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setFormData({ ...formData, rating: isNaN(val) ? 5 : Math.max(1, Math.min(5, val)) });
                }}
              />
            </FieldGroup>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="t-role-en" label="Role (English)">
              <Input
                id="t-role-en"
                value={formData.role_en || ''}
                onChange={(e) => setFormData({ ...formData, role_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="t-role-am" label="Role (Amharic)">
              <Input
                id="t-role-am"
                value={formData.role_am || ''}
                onChange={(e) => setFormData({ ...formData, role_am: e.target.value })}
              />
            </FieldGroup>
          </div>
          <FieldGroup id="t-content-en" label="Quote (English)">
            <Textarea
              id="t-content-en"
              value={formData.content_en || ''}
              onChange={(e) => setFormData({ ...formData, content_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="t-content-am" label="Quote (Amharic)">
            <Textarea
              id="t-content-am"
              value={formData.content_am || ''}
              onChange={(e) => setFormData({ ...formData, content_am: e.target.value })}
            />
          </FieldGroup>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button onClick={handleSave}>
              <Save strokeWidth={1.5} /> Save
            </Button>
            <Button variant="outline" onClick={() => { setEditingId(null); setFormData({}); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {!testimonials?.length ? (
        <EmptyState
          title="No testimonials yet"
          description="Add a verified client quote to display on the homepage and testimonials page."
          actionLabel="Add testimonial"
          onAction={startNew}
        />
      ) : (
        <div className="overflow-x-auto border-y border-[var(--hairline)]">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-[var(--hairline)] text-[13px] font-medium text-[var(--ink-2)]">
                <th className="py-3.5 pr-4">Client</th>
                <th className="py-3.5 px-4">Excerpt</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {testimonials.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-[var(--paper-2)]">
                  <td className="py-4 pr-4 align-top">
                    <div className="font-medium text-[var(--ink)]">{item.name}</div>
                    <div className="text-sm text-[var(--ink-2)]">{item.role_en}</div>
                  </td>
                  <td className="py-4 px-4 align-top text-sm text-[var(--ink-2)] max-w-md">
                    {item.content_en.slice(0, 120)}{item.content_en.length > 120 ? '…' : ''}
                  </td>
                  <td className="py-4 px-4 align-top">
                    <span className="inline-flex items-center gap-1 rounded-[2px] bg-[var(--success-soft)] px-2.5 py-1 text-xs font-medium tabular-nums text-[var(--success)]">
                      <Star className="size-3 fill-current" /> {item.rating || 5}/5
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right align-top">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                        Edit
                      </Button>
                      <Button variant="destructive" size="icon" aria-label={`Delete ${item.name}`} onClick={() => handleDelete(item.id)}>
                        <Trash2 strokeWidth={1.5} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const ContactInfoTab: React.FC = () => {
  const { data: contactInfo, isLoading } = useContactInfo();
  const updateMutation = useUpdateContactInfo();
  const [formData, setFormData] = useState<Partial<ContactInfo>>({});

  React.useEffect(() => {
    if (contactInfo) setFormData(contactInfo);
  }, [contactInfo]);

  const handleSave = async () => {
    try {
      await updateMutation.mutateAsync(formData as ContactInfo);
      toast.success('Contact info updated');
    } catch {
      toast.error('Failed to update contact info');
    }
  };

  if (isLoading) return <DashboardSkeleton rows={4} />;

  return (
    <div className="space-y-8">
      <div className="border-b border-[var(--hairline)] pb-5">
        <h2 className="display-md">Contact information</h2>
        <p className="mt-1 text-sm text-[var(--ink-2)]">Address, phone, email, and hours shown across Footer and Contact pages.</p>
      </div>
      <div className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="c-loc-en" label="Location (English)">
            <Input
              id="c-loc-en"
              value={formData.location_en || ''}
              onChange={(e) => setFormData({ ...formData, location_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="c-loc-am" label="Location (Amharic)">
            <Input
              id="c-loc-am"
              value={formData.location_am || ''}
              onChange={(e) => setFormData({ ...formData, location_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="c-addr-en" label="Address (English)">
            <Input
              id="c-addr-en"
              value={formData.address_en || ''}
              onChange={(e) => setFormData({ ...formData, address_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="c-addr-am" label="Address (Amharic)">
            <Input
              id="c-addr-am"
              value={formData.address_am || ''}
              onChange={(e) => setFormData({ ...formData, address_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="c-email" label="Email">
            <Input
              id="c-email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="c-phone" label="Phone">
            <Input
              id="c-phone"
              value={formData.phone || ''}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </FieldGroup>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="c-hours-en" label="Working hours (English)">
            <Input
              id="c-hours-en"
              value={formData.hours_en || ''}
              onChange={(e) => setFormData({ ...formData, hours_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="c-hours-am" label="Working hours (Amharic)">
            <Input
              id="c-hours-am"
              value={formData.hours_am || ''}
              onChange={(e) => setFormData({ ...formData, hours_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <Button onClick={handleSave}>
          <Save strokeWidth={1.5} /> Save changes
        </Button>
      </div>
    </div>
  );
};

const PricingTab: React.FC = () => {
  const { data: plans, isLoading } = usePricingPlans();
  const updateMutation = useUpdatePricingPlan();
  const createMutation = useCreatePricingPlan();
  const deleteMutation = useDeletePricingPlan();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<PricingPlan>>({});

  const startNew = () => {
    setEditingId('new');
    setFormData({ features_en: [], features_am: [], currency: 'ETB' });
  };

  const handleEdit = (plan: PricingPlan) => {
    setEditingId(plan.id);
    setFormData(plan);
  };

  const handleSave = async () => {
    if (!formData.name_en || !formData.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingId && editingId !== 'new') {
        await updateMutation.mutateAsync(formData as PricingPlan);
        toast.success('Plan updated');
      } else {
        const newId = formData.name_en!.toLowerCase().replace(/\s+/g, '-');
        await createMutation.mutateAsync({
          ...formData,
          id: newId,
          currency: formData.currency || 'ETB',
          period_en: formData.period_en || '/month',
          period_am: formData.period_am || '/ወር',
          features_en: formData.features_en || [],
          features_am: formData.features_am || [],
          highlighted: formData.highlighted || false,
          sort_order: formData.sort_order || 0,
        } as PricingPlan);
        toast.success('Plan created');
      }
      setEditingId(null);
      setFormData({});
    } catch {
      toast.error('Failed to save plan');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this plan?')) {
      await deleteMutation.mutateAsync(id);
      toast.success('Plan deleted');
    }
  };

  if (isLoading) return <DashboardSkeleton rows={3} />;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-5">
        <div>
          <h2 className="display-md">Pricing plans</h2>
          <p className="mt-1 text-sm text-[var(--ink-2)]">Monthly packages displayed across Home and Pricing.</p>
        </div>
        <Button onClick={startNew}>
          <Plus strokeWidth={1.5} /> Add plan
        </Button>
      </div>

      {editingId && (
        <div className="space-y-5 border border-[var(--hairline-strong)] bg-[var(--paper-2)]/50 p-6 rounded-[2px]">
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="p-name-en" label="Name (English)">
              <Input
                id="p-name-en"
                value={formData.name_en || ''}
                onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="p-name-am" label="Name (Amharic)">
              <Input
                id="p-name-am"
                value={formData.name_am || ''}
                onChange={(e) => setFormData({ ...formData, name_am: e.target.value })}
              />
            </FieldGroup>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="p-desc-en" label="Description (English)">
              <Textarea
                id="p-desc-en"
                value={formData.description_en || ''}
                onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="p-desc-am" label="Description (Amharic)">
              <Textarea
                id="p-desc-am"
                value={formData.description_am || ''}
                onChange={(e) => setFormData({ ...formData, description_am: e.target.value })}
              />
            </FieldGroup>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <FieldGroup id="p-price" label="Price">
              <Input
                id="p-price"
                value={formData.price || ''}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="p-currency" label="Currency">
              <Input
                id="p-currency"
                value={formData.currency || 'ETB'}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="p-sort" label="Sort order">
              <Input
                id="p-sort"
                type="number"
                value={formData.sort_order || 0}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) })}
              />
            </FieldGroup>
          </div>
          <FieldGroup id="p-feat-en" label="Features (English, one per line)">
            <Textarea
              id="p-feat-en"
              value={(formData.features_en || []).join('\n')}
              onChange={(e) => setFormData({ ...formData, features_en: e.target.value.split('\n').filter(Boolean) })}
            />
          </FieldGroup>
          <FieldGroup id="p-feat-am" label="Features (Amharic, one per line)">
            <Textarea
              id="p-feat-am"
              value={(formData.features_am || []).join('\n')}
              onChange={(e) => setFormData({ ...formData, features_am: e.target.value.split('\n').filter(Boolean) })}
            />
          </FieldGroup>
          <div className="flex min-h-11 items-center gap-3">
            <Switch
              id="p-highlighted"
              checked={formData.highlighted || false}
              onCheckedChange={(checked) => setFormData({ ...formData, highlighted: checked })}
            />
            <Label htmlFor="p-highlighted" className="cursor-pointer text-[15px]">
              Highlighted (Most Popular)
            </Label>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button onClick={handleSave}>
              <Save strokeWidth={1.5} /> Save
            </Button>
            <Button variant="outline" onClick={() => { setEditingId(null); setFormData({}); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {!plans?.length ? (
        <EmptyState
          title="No pricing plans"
          description="Create a monthly tier or custom enterprise option."
          actionLabel="Add plan"
          onAction={startNew}
        />
      ) : (
        <div className="overflow-x-auto border-y border-[var(--hairline)]">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-[var(--hairline)] text-[13px] font-medium text-[var(--ink-2)]">
                <th className="py-3.5 pr-4">Plan</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {plans.map((plan) => (
                <tr key={plan.id} className="transition-colors hover:bg-[var(--paper-2)]">
                  <td className="py-4 pr-4">
                    <div className="font-medium text-[var(--ink)]">{plan.name_en}</div>
                    <div className="text-xs text-[var(--ink-2)]">{plan.features_en?.length || 0} features</div>
                  </td>
                  <td className="py-4 px-4 tabular-nums text-[var(--ink)]">
                    {plan.price} {plan.currency} {plan.period_en}
                  </td>
                  <td className="py-4 px-4">
                    {plan.highlighted ? (
                      <span className="inline-flex rounded-[2px] bg-[var(--success-soft)] px-2.5 py-1 text-xs font-medium text-[var(--success)]">
                        Highlighted
                      </span>
                    ) : (
                      <span className="inline-flex rounded-[2px] bg-[var(--paper-2)] px-2.5 py-1 text-xs font-medium text-[var(--ink-2)]">
                        Standard
                      </span>
                    )}
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(plan)}>
                        Edit
                      </Button>
                      <Button variant="destructive" size="icon" aria-label={`Delete ${plan.name_en}`} onClick={() => handleDelete(plan.id)}>
                        <Trash2 strokeWidth={1.5} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const HomeTab: React.FC = () => {
  const { data: content, isLoading } = useHomeContent();
  const updateMutation = useUpdateHomeContent();
  const [formData, setFormData] = useState<Partial<HomeContent>>({});

  React.useEffect(() => {
    if (content) setFormData(content);
  }, [content]);

  const handleSave = async () => {
    try {
      await updateMutation.mutateAsync(formData as HomeContent);
      toast.success('Home page updated');
    } catch {
      toast.error('Failed to update home page');
    }
  };

  if (isLoading) return <DashboardSkeleton rows={4} />;

  return (
    <div className="space-y-8">
      <div className="border-b border-[var(--hairline)] pb-5">
        <h2 className="display-md">Home page content</h2>
        <p className="mt-1 text-sm text-[var(--ink-2)]">Hero headline, subtitle, and primary calls to action.</p>
      </div>

      <div className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="h-badge-en" label="Eyebrow text (English)">
            <Input
              id="h-badge-en"
              value={formData.badge_en || ''}
              onChange={(e) => setFormData({ ...formData, badge_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="h-badge-am" label="Eyebrow text (Amharic)">
            <Input
              id="h-badge-am"
              value={formData.badge_am || ''}
              onChange={(e) => setFormData({ ...formData, badge_am: e.target.value })}
            />
          </FieldGroup>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="h-title-en" label="Title (English)">
            <Input
              id="h-title-en"
              value={formData.title_en || ''}
              onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="h-title-am" label="Title (Amharic)">
            <Input
              id="h-title-am"
              value={formData.title_am || ''}
              onChange={(e) => setFormData({ ...formData, title_am: e.target.value })}
            />
          </FieldGroup>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="h-high-en" label="Title continuation (English)">
            <Input
              id="h-high-en"
              value={formData.highlight_en || ''}
              onChange={(e) => setFormData({ ...formData, highlight_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="h-high-am" label="Title continuation (Amharic)">
            <Input
              id="h-high-am"
              value={formData.highlight_am || ''}
              onChange={(e) => setFormData({ ...formData, highlight_am: e.target.value })}
            />
          </FieldGroup>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="h-sub-en" label="Subtitle (English)">
            <Textarea
              id="h-sub-en"
              value={formData.subtitle_en || ''}
              onChange={(e) => setFormData({ ...formData, subtitle_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="h-sub-am" label="Subtitle (Amharic)">
            <Textarea
              id="h-sub-am"
              value={formData.subtitle_am || ''}
              onChange={(e) => setFormData({ ...formData, subtitle_am: e.target.value })}
            />
          </FieldGroup>
        </div>

        <div className="border-t border-[var(--hairline)] pt-6 space-y-5">
          <h3 className="text-[13px] font-medium text-[var(--ink-2)]">CTA Buttons</h3>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="h-cta1-en" label="Primary CTA (English)">
              <Input
                id="h-cta1-en"
                value={formData.cta_primary_en || ''}
                onChange={(e) => setFormData({ ...formData, cta_primary_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="h-cta1-am" label="Primary CTA (Amharic)">
              <Input
                id="h-cta1-am"
                value={formData.cta_primary_am || ''}
                onChange={(e) => setFormData({ ...formData, cta_primary_am: e.target.value })}
              />
            </FieldGroup>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="h-cta2-en" label="Secondary CTA (English)">
              <Input
                id="h-cta2-en"
                value={formData.cta_secondary_en || ''}
                onChange={(e) => setFormData({ ...formData, cta_secondary_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="h-cta2-am" label="Secondary CTA (Amharic)">
              <Input
                id="h-cta2-am"
                value={formData.cta_secondary_am || ''}
                onChange={(e) => setFormData({ ...formData, cta_secondary_am: e.target.value })}
              />
            </FieldGroup>
          </div>
        </div>

        <Button onClick={handleSave}>
          <Save strokeWidth={1.5} /> Save changes
        </Button>
      </div>
    </div>
  );
};

const ServicesTab: React.FC = () => {
  const { data: content, isLoading: isContentLoading } = useServicesContent();
  const { data: services, isLoading: isServicesLoading } = useServiceItems();
  const updateContentMutation = useUpdateServicesContent();
  const updateServiceMutation = useUpdateServiceItem();
  const createServiceMutation = useCreateServiceItem();
  const deleteServiceMutation = useDeleteServiceItem();

  const [contentForm, setContentForm] = useState<Partial<ServicesContent>>({});
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({});

  React.useEffect(() => {
    if (content) setContentForm(content);
  }, [content]);

  const startNewService = () => {
    setEditingServiceId('new');
    setServiceForm({ id: Math.random().toString(36).slice(2, 11), features_en: [], features_am: [] });
  };

  const handleSaveContent = async () => {
    try {
      await updateContentMutation.mutateAsync(contentForm as ServicesContent);
      toast.success('Services page content updated');
    } catch {
      toast.error('Failed to update content');
    }
  };

  const handleEditService = (service: ServiceItem) => {
    setEditingServiceId(service.id);
    setServiceForm(service);
  };

  const handleSaveService = async () => {
    if (!serviceForm.title_en || !serviceForm.id) {
      toast.error('Required fields missing');
      return;
    }
    try {
      if (editingServiceId && editingServiceId !== 'new') {
        await updateServiceMutation.mutateAsync(serviceForm as ServiceItem);
        toast.success('Service updated');
      } else {
        await createServiceMutation.mutateAsync({
          ...serviceForm,
          features_en: serviceForm.features_en || [],
          features_am: serviceForm.features_am || [],
          sort_order: serviceForm.sort_order || 0,
        } as ServiceItem);
        toast.success('Service created');
      }
      setEditingServiceId(null);
      setServiceForm({});
    } catch {
      toast.error('Failed to save service');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (confirm('Delete this service?')) {
      await deleteServiceMutation.mutateAsync(id);
      toast.success('Service deleted');
    }
  };

  if (isContentLoading || isServicesLoading) return <DashboardSkeleton rows={3} />;

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <div className="border-b border-[var(--hairline)] pb-5">
          <h2 className="display-md">Services header</h2>
          <p className="mt-1 text-sm text-[var(--ink-2)]">Title and introduction on the Services page.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="s-title-en" label="Title (English)">
            <Input
              id="s-title-en"
              value={contentForm.title_en || ''}
              onChange={(e) => setContentForm({ ...contentForm, title_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="s-title-am" label="Title (Amharic)">
            <Input
              id="s-title-am"
              value={contentForm.title_am || ''}
              onChange={(e) => setContentForm({ ...contentForm, title_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="s-desc-en" label="Description (English)">
            <Textarea
              id="s-desc-en"
              value={contentForm.description_en || ''}
              onChange={(e) => setContentForm({ ...contentForm, description_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="s-desc-am" label="Description (Amharic)">
            <Textarea
              id="s-desc-am"
              value={contentForm.description_am || ''}
              onChange={(e) => setContentForm({ ...contentForm, description_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <Button onClick={handleSaveContent}>
          <Save strokeWidth={1.5} /> Save header
        </Button>
      </div>

      <div className="space-y-6 border-t border-[var(--hairline)] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="display-md">Services list</h3>
          <Button onClick={startNewService}>
            <Plus strokeWidth={1.5} /> Add service
          </Button>
        </div>

        {editingServiceId && (
          <div className="space-y-5 border border-[var(--hairline-strong)] bg-[var(--paper-2)]/50 p-6 rounded-[2px]">
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="si-id" label="ID (Slug)">
                <Input
                  id="si-id"
                  value={serviceForm.id || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, id: e.target.value })}
                  disabled={editingServiceId !== 'new'}
                />
              </FieldGroup>
              <FieldGroup id="si-icon" label="Icon name">
                <Input
                  id="si-icon"
                  value={serviceForm.icon || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="si-t-en" label="Title (English)">
                <Input
                  id="si-t-en"
                  value={serviceForm.title_en || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, title_en: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="si-t-am" label="Title (Amharic)">
                <Input
                  id="si-t-am"
                  value={serviceForm.title_am || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, title_am: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="si-sd-en" label="Short description (English)">
                <Input
                  id="si-sd-en"
                  value={serviceForm.short_desc_en || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, short_desc_en: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="si-sd-am" label="Short description (Amharic)">
                <Input
                  id="si-sd-am"
                  value={serviceForm.short_desc_am || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, short_desc_am: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="si-fd-en" label="Full description (English)">
                <Textarea
                  id="si-fd-en"
                  value={serviceForm.full_desc_en || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, full_desc_en: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="si-fd-am" label="Full description (Amharic)">
                <Textarea
                  id="si-fd-am"
                  value={serviceForm.full_desc_am || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, full_desc_am: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="si-f-en" label="Features (English, one per line)">
                <Textarea
                  id="si-f-en"
                  value={(serviceForm.features_en || []).join('\n')}
                  onChange={(e) => setServiceForm({ ...serviceForm, features_en: e.target.value.split('\n').filter(Boolean) })}
                />
              </FieldGroup>
              <FieldGroup id="si-f-am" label="Features (Amharic, one per line)">
                <Textarea
                  id="si-f-am"
                  value={(serviceForm.features_am || []).join('\n')}
                  onChange={(e) => setServiceForm({ ...serviceForm, features_am: e.target.value.split('\n').filter(Boolean) })}
                />
              </FieldGroup>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleSaveService}>
                <Save strokeWidth={1.5} /> Save service
              </Button>
              <Button variant="outline" onClick={() => { setEditingServiceId(null); setServiceForm({}); }}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {!services?.length ? (
          <EmptyState
            title="No services configured"
            description="Add a service offering to display on the Home and Services pages."
            actionLabel="Add service"
            onAction={startNewService}
          />
        ) : (
          <div className="overflow-x-auto border-y border-[var(--hairline)]">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[var(--hairline)] text-[13px] font-medium text-[var(--ink-2)]">
                  <th className="py-3.5 pr-4">Service</th>
                  <th className="py-3.5 px-4">Summary</th>
                  <th className="py-3.5 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {services.map((service) => (
                  <tr key={service.id} className="transition-colors hover:bg-[var(--paper-2)]">
                    <td className="py-4 pr-4">
                      <div className="font-medium text-[var(--ink)]">{service.title_en}</div>
                      <div className="text-sm text-[var(--ink-2)]">{service.title_am}</div>
                    </td>
                    <td className="py-4 px-4 text-sm text-[var(--ink-2)]">{service.short_desc_en}</td>
                    <td className="py-4 pl-4 text-right">
                      <div className="inline-flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEditService(service)}>
                          Edit
                        </Button>
                        <Button variant="destructive" size="icon" aria-label={`Delete ${service.title_en}`} onClick={() => handleDeleteService(service.id)}>
                          <Trash2 strokeWidth={1.5} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const AboutTab: React.FC = () => {
  const { data: content, isLoading: isContentLoading } = useAboutContent();
  const { data: teamMembers, isLoading: isTeamLoading } = useTeamMembers();
  const updateContentMutation = useUpdateAboutContent();
  const updateTeamMutation = useUpdateTeamMember();
  const createTeamMutation = useCreateTeamMember();
  const deleteTeamMutation = useDeleteTeamMember();

  const [contentForm, setContentForm] = useState<Partial<AboutContent>>({});
  const [editingMemberId, setEditingMemberId] = useState<number | null>(null);
  const [memberForm, setMemberForm] = useState<Partial<TeamMember>>({});

  React.useEffect(() => {
    if (content) setContentForm(content);
  }, [content]);

  const startNewMember = () => {
    setEditingMemberId(0);
    setMemberForm({ sort_order: 0 });
  };

  const handleSaveContent = async () => {
    try {
      await updateContentMutation.mutateAsync(contentForm as AboutContent);
      toast.success('About page content updated');
    } catch {
      toast.error('Failed to update content');
    }
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setMemberForm(member);
  };

  const handleSaveMember = async () => {
    if (!memberForm.name || !memberForm.role_en) {
      toast.error('Required fields missing');
      return;
    }
    try {
      if (editingMemberId && editingMemberId !== 0) {
        await updateTeamMutation.mutateAsync(memberForm as TeamMember);
        toast.success('Team member updated');
      } else {
        await createTeamMutation.mutateAsync({
          name: memberForm.name!,
          role_en: memberForm.role_en || '',
          role_am: memberForm.role_am || '',
          bio_en: memberForm.bio_en || '',
          bio_am: memberForm.bio_am || '',
          image_url: memberForm.image_url || '/placeholder.svg',
          sort_order: memberForm.sort_order || 0,
        });
        toast.success('Team member created');
      }
      setEditingMemberId(null);
      setMemberForm({});
    } catch (error) {
      console.error('Error saving team member:', error);
      toast.error('Failed to save team member');
    }
  };

  const handleDeleteMember = async (id: number) => {
    if (confirm('Delete this team member?')) {
      await deleteTeamMutation.mutateAsync(id);
      toast.success('Team member deleted');
    }
  };

  if (isContentLoading || isTeamLoading) return <DashboardSkeleton rows={3} />;

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <div className="border-b border-[var(--hairline)] pb-5">
          <h2 className="display-md">About content</h2>
          <p className="mt-1 text-sm text-[var(--ink-2)]">Heading, Mission, and Vision copy.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="a-title-en" label="Title (English)">
            <Input
              id="a-title-en"
              value={contentForm.title_en || ''}
              onChange={(e) => setContentForm({ ...contentForm, title_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="a-title-am" label="Title (Amharic)">
            <Input
              id="a-title-am"
              value={contentForm.title_am || ''}
              onChange={(e) => setContentForm({ ...contentForm, title_am: e.target.value })}
            />
          </FieldGroup>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <FieldGroup id="a-desc-en" label="Description (English)">
            <Textarea
              id="a-desc-en"
              value={contentForm.description_en || ''}
              onChange={(e) => setContentForm({ ...contentForm, description_en: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup id="a-desc-am" label="Description (Amharic)">
            <Textarea
              id="a-desc-am"
              value={contentForm.description_am || ''}
              onChange={(e) => setContentForm({ ...contentForm, description_am: e.target.value })}
            />
          </FieldGroup>
        </div>

        <div className="border-t border-[var(--hairline)] pt-6 space-y-5">
          <h3 className="text-[13px] font-medium text-[var(--ink-2)]">Mission</h3>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="a-mtitle-en" label="Mission title (English)">
              <Input
                id="a-mtitle-en"
                value={contentForm.mission_title_en || ''}
                onChange={(e) => setContentForm({ ...contentForm, mission_title_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-mtitle-am" label="Mission title (Amharic)">
              <Input
                id="a-mtitle-am"
                value={contentForm.mission_title_am || ''}
                onChange={(e) => setContentForm({ ...contentForm, mission_title_am: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-mbody-en" label="Mission statement (English)">
              <Textarea
                id="a-mbody-en"
                value={contentForm.mission_content_en || ''}
                onChange={(e) => setContentForm({ ...contentForm, mission_content_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-mbody-am" label="Mission statement (Amharic)">
              <Textarea
                id="a-mbody-am"
                value={contentForm.mission_content_am || ''}
                onChange={(e) => setContentForm({ ...contentForm, mission_content_am: e.target.value })}
              />
            </FieldGroup>
          </div>
        </div>

        <div className="border-t border-[var(--hairline)] pt-6 space-y-5">
          <h3 className="text-[13px] font-medium text-[var(--ink-2)]">Vision</h3>
          <div className="grid gap-5 md:grid-cols-2">
            <FieldGroup id="a-vtitle-en" label="Vision title (English)">
              <Input
                id="a-vtitle-en"
                value={contentForm.vision_title_en || ''}
                onChange={(e) => setContentForm({ ...contentForm, vision_title_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-vtitle-am" label="Vision title (Amharic)">
              <Input
                id="a-vtitle-am"
                value={contentForm.vision_title_am || ''}
                onChange={(e) => setContentForm({ ...contentForm, vision_title_am: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-vbody-en" label="Vision statement (English)">
              <Textarea
                id="a-vbody-en"
                value={contentForm.vision_content_en || ''}
                onChange={(e) => setContentForm({ ...contentForm, vision_content_en: e.target.value })}
              />
            </FieldGroup>
            <FieldGroup id="a-vbody-am" label="Vision statement (Amharic)">
              <Textarea
                id="a-vbody-am"
                value={contentForm.vision_content_am || ''}
                onChange={(e) => setContentForm({ ...contentForm, vision_content_am: e.target.value })}
              />
            </FieldGroup>
          </div>
        </div>

        <Button onClick={handleSaveContent}>
          <Save strokeWidth={1.5} /> Save content
        </Button>
      </div>

      <div className="space-y-6 border-t border-[var(--hairline)] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="display-md">Team members</h3>
          <Button onClick={startNewMember}>
            <Plus strokeWidth={1.5} /> Add member
          </Button>
        </div>

        {editingMemberId !== null && (
          <div className="space-y-5 border border-[var(--hairline-strong)] bg-[var(--paper-2)]/50 p-6 rounded-[2px]">
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="m-name" label="Name">
                <Input
                  id="m-name"
                  value={memberForm.name || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="m-img" label="Image URL">
                <Input
                  id="m-img"
                  value={memberForm.image_url || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, image_url: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="m-r-en" label="Role (English)">
                <Input
                  id="m-r-en"
                  value={memberForm.role_en || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, role_en: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="m-r-am" label="Role (Amharic)">
                <Input
                  id="m-r-am"
                  value={memberForm.role_am || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, role_am: e.target.value })}
                />
              </FieldGroup>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FieldGroup id="m-b-en" label="Bio (English)">
                <Textarea
                  id="m-b-en"
                  value={memberForm.bio_en || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, bio_en: e.target.value })}
                />
              </FieldGroup>
              <FieldGroup id="m-b-am" label="Bio (Amharic)">
                <Textarea
                  id="m-b-am"
                  value={memberForm.bio_am || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, bio_am: e.target.value })}
                />
              </FieldGroup>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleSaveMember}>
                <Save strokeWidth={1.5} /> Save member
              </Button>
              <Button variant="outline" onClick={() => { setEditingMemberId(null); setMemberForm({}); }}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {!teamMembers?.length ? (
          <EmptyState
            title="No team members listed"
            description="Add a team member to display their role and bio on the About page."
            actionLabel="Add member"
            onAction={startNewMember}
          />
        ) : (
          <div className="overflow-x-auto border-y border-[var(--hairline)]">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[var(--hairline)] text-[13px] font-medium text-[var(--ink-2)]">
                  <th className="py-3.5 pr-4">Member</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {teamMembers.map((member) => {
                  const initials = member.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase();

                  return (
                    <tr key={member.id} className="transition-colors hover:bg-[var(--paper-2)]">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[var(--hairline)] bg-[var(--paper-2)] font-serif text-sm text-[var(--forest)]">
                            {initials}
                          </span>
                          <span className="font-medium text-[var(--ink)]">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-[var(--ink-2)]">{member.role_en}</td>
                      <td className="py-4 pl-4 text-right">
                        <div className="inline-flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditMember(member)}>
                            Edit
                          </Button>
                          <Button variant="destructive" size="icon" aria-label={`Delete ${member.name}`} onClick={() => handleDeleteMember(member.id)}>
                            <Trash2 strokeWidth={1.5} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const NAV_ITEMS: { key: TabKey; label: { en: string; am: string }; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { key: 'home', label: { en: 'Home', am: 'መነሻ' }, icon: Home },
  { key: 'services', label: { en: 'Services', am: 'አገልግሎቶች' }, icon: Briefcase },
  { key: 'about', label: { en: 'About', am: 'ስለ እኛ' }, icon: Info },
  { key: 'testimonials', label: { en: 'Testimonials', am: 'ምስክርነቶች' }, icon: Users },
  { key: 'contact', label: { en: 'Contact info', am: 'መገኛ' }, icon: Phone },
  { key: 'pricing', label: { en: 'Pricing', am: 'ዋጋ' }, icon: CreditCard },
];

const Admin: React.FC = () => {
  const { session, loading, signOut } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [railCollapsed, setRailCollapsed] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--paper)] p-8">
        <div className="container-custom">
          <DashboardSkeleton rows={5} />
        </div>
      </div>
    );
  }

  if (!session) {
    return <AdminLogin />;
  }

  if (!session.user.email || !ALLOWED_ADMIN_EMAILS.includes(session.user.email)) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-[72px] border-b border-[var(--hairline)] bg-[rgba(245,245,240,0.92)] backdrop-blur-md">
        <div className="flex h-full items-center justify-between gap-4 px-5 md:px-8">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex min-h-11 items-center gap-3" aria-label="BROOK AI home">
              <BrookLogoMark />
              <span lang="en" className="whitespace-nowrap text-[15px] font-semibold tracking-tight">
                BROOK AI
              </span>
            </Link>
            <span aria-hidden="true" className="text-[var(--ink-3)]">/</span>
            <h1 className="font-sans text-[15px] font-medium text-[var(--ink-2)]">
              {t({ en: 'Dashboard', am: 'ዳሽቦርድ' })}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSegmentedControl />
            <Link
              to="/"
              className="hidden min-h-11 items-center gap-1.5 px-2 text-sm text-[var(--ink-2)] hover:text-[var(--ink)] sm:inline-flex"
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} />
              <span className="link-underline py-0.5">{t({ en: 'View site', am: 'ጣቢያውን ይመልከቱ' })}</span>
            </Link>
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              <LogOut strokeWidth={1.5} />
              <span className="hidden sm:inline">{t({ en: 'Sign out', am: 'ውጣ' })}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Tab Strip */}
      <nav
        aria-label="Dashboard sections"
        className="flex gap-1 overflow-x-auto border-b border-[var(--hairline)] px-5 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[2px] px-3 text-sm transition-colors ${
                active
                  ? 'bg-[var(--forest)] text-[var(--paper)]'
                  : 'text-[var(--ink-2)] hover:bg-[var(--paper-2)]'
              }`}
            >
              <Icon className="size-4" strokeWidth={1.5} />
              <span>{t(item.label)}</span>
            </button>
          );
        })}
      </nav>

      {/* Desktop 240px Collapsible Rail + Main Content */}
      <div className="flex min-h-[calc(100vh-72px)]">
        <aside
          aria-label="Dashboard navigation"
          className={`hidden shrink-0 flex-col justify-between border-r border-[var(--hairline)] bg-[var(--paper)] transition-[width] duration-200 ease-brook md:flex ${
            railCollapsed ? 'w-[72px]' : 'w-[240px]'
          }`}
        >
          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  aria-current={active ? 'page' : undefined}
                  title={railCollapsed ? t(item.label) : undefined}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-[2px] px-3 text-[15px] transition-colors ${
                    active
                      ? 'bg-[var(--paper-2)] font-medium text-[var(--forest)] border-l-2 border-[var(--forest)]'
                      : 'text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.5} />
                  {!railCollapsed && <span className="truncate">{t(item.label)}</span>}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[var(--hairline)] p-3">
            <button
              type="button"
              onClick={() => setRailCollapsed((v) => !v)}
              aria-label={railCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="flex min-h-11 w-full items-center gap-3 rounded-[2px] px-3 text-sm text-[var(--ink-2)] transition-colors hover:bg-[var(--paper-2)] hover:text-[var(--ink)]"
            >
              {railCollapsed ? (
                <PanelLeftOpen className="size-4 shrink-0" strokeWidth={1.5} />
              ) : (
                <>
                  <PanelLeftClose className="size-4 shrink-0" strokeWidth={1.5} />
                  <span>Collapse</span>
                </>
              )}
            </button>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1 px-5 py-10 md:px-12 md:py-12">
          <div className="mx-auto max-w-4xl">
            {activeTab === 'home' && <HomeTab />}
            {activeTab === 'services' && <ServicesTab />}
            {activeTab === 'about' && <AboutTab />}
            {activeTab === 'testimonials' && <TestimonialsTab />}
            {activeTab === 'contact' && <ContactInfoTab />}
            {activeTab === 'pricing' && <PricingTab />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
