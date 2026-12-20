import React, { useState } from 'react';
import { Lock, LogOut, Users, Phone, CreditCard, Plus, Trash2, Save, Home, Briefcase, Info, Star, Type, ExternalLink, AlertTriangle } from 'lucide-react';
import { supabase } from "@/integrations/supabase/client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { ContentEditor } from '@/pages/admin/ContentEditor';
import { ImageField } from '@/pages/admin/ImageField';
import { SERVICE_ICONS, SERVICE_ICON_NAMES } from '@/lib/serviceIcons';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { session } = useAuth();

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
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <LogOut className="w-12 h-12 text-destructive mx-auto mb-4" />
            <CardTitle className="text-destructive">Access denied</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p>You are signed in as {session.user.email}, but this account is not an admin.</p>
            <Button variant="outline" onClick={() => supabase.auth.signOut()} className="w-full">
              Sign out
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <CardTitle>Admin Access</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/50 mb-2"
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background/50"
                required
              />
              {error && <p className="text-destructive text-sm mt-1">{error}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const TestimonialsTab: React.FC = () => {
  const { data: testimonials, isLoading } = useTestimonials();
  const updateMutation = useUpdateTestimonial();
  const createMutation = useCreateTestimonial();
  const deleteMutation = useDeleteTestimonial();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<Testimonial>>({});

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
        const { id, created_at, ...newTestimonial } = formData;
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

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Testimonials</h2>
        <Button onClick={() => { setEditingId(0); setFormData({ rating: 5, name: '', content_en: '', content_am: '', role_en: '', role_am: '' }); }}>
          <Plus className="w-4 h-4 mr-2" /> Add New
        </Button>
      </div>

      {(editingId !== null) && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Rating (1-5)</Label>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={formData.rating !== undefined ? formData.rating : 5}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setFormData({ ...formData, rating: isNaN(val) ? 5 : Math.max(1, Math.min(5, val)) });
                  }}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Role (English)</Label>
                <Input
                  value={formData.role_en || ''}
                  onChange={(e) => setFormData({ ...formData, role_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Role (Amharic)</Label>
                <Input
                  value={formData.role_am || ''}
                  onChange={(e) => setFormData({ ...formData, role_am: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Content (English)</Label>
              <Textarea
                value={formData.content_en || ''}
                onChange={(e) => setFormData({ ...formData, content_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Content (Amharic)</Label>
              <Textarea
                value={formData.content_am || ''}
                onChange={(e) => setFormData({ ...formData, content_am: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Save</Button>
              <Button variant="outline" onClick={() => { setEditingId(null); setFormData({}); }}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {testimonials?.map((t) => (
          <Card key={t.id}>
            <CardContent className="pt-6 flex justify-between items-start">
              <div>
                <p className="font-semibold">{t.name}</p>
                <div className="flex gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < (t.rating || 5) ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{t.role_en}</p>
                <p className="mt-2 text-sm">{t.content_en.slice(0, 100)}...</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(t)}>Edit</Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(t.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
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

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Contact Information</h2>
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Location (English)</Label>
              <Input
                value={formData.location_en || ''}
                onChange={(e) => setFormData({ ...formData, location_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Location (Amharic)</Label>
              <Input
                value={formData.location_am || ''}
                onChange={(e) => setFormData({ ...formData, location_am: e.target.value })}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Address (English)</Label>
              <Input
                value={formData.address_en || ''}
                onChange={(e) => setFormData({ ...formData, address_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Address (Amharic)</Label>
              <Input
                value={formData.address_am || ''}
                onChange={(e) => setFormData({ ...formData, address_am: e.target.value })}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Working Hours (English)</Label>
              <Input
                value={formData.hours_en || ''}
                onChange={(e) => setFormData({ ...formData, hours_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Working Hours (Amharic)</Label>
              <Input
                value={formData.hours_am || ''}
                onChange={(e) => setFormData({ ...formData, hours_am: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
        </CardContent>
      </Card>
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

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Pricing Plans</h2>
        <Button onClick={() => { setEditingId('new'); setFormData({ features_en: [], features_am: [] }); }}>
          <Plus className="w-4 h-4 mr-2" /> Add New
        </Button>
      </div>

      {editingId && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Name (English)</Label>
                <Input
                  value={formData.name_en || ''}
                  onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Name (Amharic)</Label>
                <Input
                  value={formData.name_am || ''}
                  onChange={(e) => setFormData({ ...formData, name_am: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Description (English)</Label>
                <Textarea
                  value={formData.description_en || ''}
                  onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Description (Amharic)</Label>
                <Textarea
                  value={formData.description_am || ''}
                  onChange={(e) => setFormData({ ...formData, description_am: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label>Price</Label>
                <Input
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div>
                <Label>Currency</Label>
                <Input
                  value={formData.currency || 'ETB'}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                />
              </div>
              <div>
                <Label>Sort Order</Label>
                <Input
                  type="number"
                  value={formData.sort_order || 0}
                  onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) })}
                />
              </div>
            </div>
            <div>
              <Label>Features (English) - one per line</Label>
              <Textarea
                value={(formData.features_en || []).join('\n')}
                onChange={(e) => setFormData({ ...formData, features_en: e.target.value.split('\n').filter(Boolean) })}
              />
            </div>
            <div>
              <Label>Features (Amharic) - one per line</Label>
              <Textarea
                value={(formData.features_am || []).join('\n')}
                onChange={(e) => setFormData({ ...formData, features_am: e.target.value.split('\n').filter(Boolean) })}
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={formData.highlighted || false}
                onCheckedChange={(checked) => setFormData({ ...formData, highlighted: checked })}
              />
              <Label>Highlighted (Most Popular)</Label>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Save</Button>
              <Button variant="outline" onClick={() => { setEditingId(null); setFormData({}); }}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {plans?.map((plan) => (
          <Card key={plan.id} className={plan.highlighted ? 'border-primary' : ''}>
            <CardContent className="pt-6 flex justify-between items-start">
              <div>
                <p className="font-semibold">{plan.name_en}</p>
                <p className="text-lg text-primary">{plan.price} {plan.currency}{plan.period_en}</p>
                <p className="text-sm text-muted-foreground">{plan.features_en?.length || 0} features</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(plan)}>Edit</Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(plan.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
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

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Home Page Content</h2>
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Title (English)</Label>
              <Input
                value={formData.title_en || ''}
                onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Title (Amharic)</Label>
              <Input
                value={formData.title_am || ''}
                onChange={(e) => setFormData({ ...formData, title_am: e.target.value })}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Title, continued (English, optional)</Label>
              <Input
                value={formData.highlight_en || ''}
                onChange={(e) => setFormData({ ...formData, highlight_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Title, continued (Amharic, optional)</Label>
              <Input
                value={formData.highlight_am || ''}
                onChange={(e) => setFormData({ ...formData, highlight_am: e.target.value })}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Subtitle (English)</Label>
              <Textarea
                value={formData.subtitle_en || ''}
                onChange={(e) => setFormData({ ...formData, subtitle_en: e.target.value })}
              />
            </div>
            <div>
              <Label>Subtitle (Amharic)</Label>
              <Textarea
                value={formData.subtitle_am || ''}
                onChange={(e) => setFormData({ ...formData, subtitle_am: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium">CTA Buttons</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Primary CTA (English)</Label>
                <Input
                  value={formData.cta_primary_en || ''}
                  onChange={(e) => setFormData({ ...formData, cta_primary_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Primary CTA (Amharic)</Label>
                <Input
                  value={formData.cta_primary_am || ''}
                  onChange={(e) => setFormData({ ...formData, cta_primary_am: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Secondary CTA (English)</Label>
                <Input
                  value={formData.cta_secondary_en || ''}
                  onChange={(e) => setFormData({ ...formData, cta_secondary_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Secondary CTA (Amharic)</Label>
                <Input
                  value={formData.cta_secondary_am || ''}
                  onChange={(e) => setFormData({ ...formData, cta_secondary_am: e.target.value })}
                />
              </div>
            </div>
          </div>

          <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
        </CardContent>
      </Card>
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

  if (isContentLoading || isServicesLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Page Header</h2>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Title (English)</Label>
                <Input
                  value={contentForm.title_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, title_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Title (Amharic)</Label>
                <Input
                  value={contentForm.title_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, title_am: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Description (English)</Label>
                <Textarea
                  value={contentForm.description_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, description_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Description (Amharic)</Label>
                <Textarea
                  value={contentForm.description_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, description_am: e.target.value })}
                />
              </div>
            </div>
            <Button onClick={handleSaveContent}><Save className="w-4 h-4 mr-2" /> Save Header</Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Services List</h2>
          <Button onClick={() => { setEditingServiceId('new'); setServiceForm({ id: Math.random().toString(36).substr(2, 9), features_en: [], features_am: [] }); }}>
            <Plus className="w-4 h-4 mr-2" /> Add Service
          </Button>
        </div>

        {editingServiceId && (
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>ID (Slug)</Label>
                  <Input
                    value={serviceForm.id || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, id: e.target.value })}
                    disabled={editingServiceId !== 'new'}
                  />
                </div>
                <div>
                  <Label>Icon</Label>
                  <Select value={serviceForm.icon || ''} onValueChange={(icon) => setServiceForm({ ...serviceForm, icon })}>
                    <SelectTrigger><SelectValue placeholder="Choose an icon" /></SelectTrigger>
                    <SelectContent>
                      {SERVICE_ICON_NAMES.map((name) => {
                        const Icon = SERVICE_ICONS[name];
                        return (
                          <SelectItem key={name} value={name}>
                            <span className="flex items-center gap-2"><Icon className="size-4" /> {name}</span>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Title (English)</Label>
                  <Input
                    value={serviceForm.title_en || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, title_en: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Title (Amharic)</Label>
                  <Input
                    value={serviceForm.title_am || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, title_am: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Short Description (English)</Label>
                  <Input
                    value={serviceForm.short_desc_en || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, short_desc_en: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Short Description (Amharic)</Label>
                  <Input
                    value={serviceForm.short_desc_am || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, short_desc_am: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Full Description (English)</Label>
                  <Textarea
                    value={serviceForm.full_desc_en || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, full_desc_en: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Full Description (Amharic)</Label>
                  <Textarea
                    value={serviceForm.full_desc_am || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, full_desc_am: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Features (English) - one per line</Label>
                  <Textarea
                    value={(serviceForm.features_en || []).join('\n')}
                    onChange={(e) => setServiceForm({ ...serviceForm, features_en: e.target.value.split('\n').filter(Boolean) })}
                  />
                </div>
                <div>
                  <Label>Features (Amharic) - one per line</Label>
                  <Textarea
                    value={(serviceForm.features_am || []).join('\n')}
                    onChange={(e) => setServiceForm({ ...serviceForm, features_am: e.target.value.split('\n').filter(Boolean) })}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleSaveService}><Save className="w-4 h-4 mr-2" /> Save Service</Button>
                <Button variant="outline" onClick={() => { setEditingServiceId(null); setServiceForm({}); }}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {services?.map((service) => (
            <Card key={service.id}>
              <CardContent className="pt-6 flex justify-between items-start">
                <div>
                  <p className="font-semibold">{service.title_en} ({service.title_am})</p>
                  <p className="text-sm text-muted-foreground">{service.short_desc_en}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditService(service)}>Edit</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteService(service.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
        const { id, created_at, ...newMember } = memberForm;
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

  if (isContentLoading || isTeamLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Page Content</h2>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Title (English)</Label>
                <Input
                  value={contentForm.title_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, title_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Title (Amharic)</Label>
                <Input
                  value={contentForm.title_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, title_am: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Description (English)</Label>
                <Textarea
                  value={contentForm.description_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, description_en: e.target.value })}
                />
              </div>
              <div>
                <Label>Description (Amharic)</Label>
                <Textarea
                  value={contentForm.description_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, description_am: e.target.value })}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Mission</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Input
                  placeholder="Mission Title (EN)"
                  value={contentForm.mission_title_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, mission_title_en: e.target.value })}
                />
                <Input
                  placeholder="Mission Title (AM)"
                  value={contentForm.mission_title_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, mission_title_am: e.target.value })}
                />
                <Textarea
                  placeholder="Mission Content (EN)"
                  value={contentForm.mission_content_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, mission_content_en: e.target.value })}
                />
                <Textarea
                  placeholder="Mission Content (AM)"
                  value={contentForm.mission_content_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, mission_content_am: e.target.value })}
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Vision</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Input
                  placeholder="Vision Title (EN)"
                  value={contentForm.vision_title_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, vision_title_en: e.target.value })}
                />
                <Input
                  placeholder="Vision Title (AM)"
                  value={contentForm.vision_title_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, vision_title_am: e.target.value })}
                />
                <Textarea
                  placeholder="Vision Content (EN)"
                  value={contentForm.vision_content_en || ''}
                  onChange={(e) => setContentForm({ ...contentForm, vision_content_en: e.target.value })}
                />
                <Textarea
                  placeholder="Vision Content (AM)"
                  value={contentForm.vision_content_am || ''}
                  onChange={(e) => setContentForm({ ...contentForm, vision_content_am: e.target.value })}
                />
              </div>
            </div>

            <Button onClick={handleSaveContent}><Save className="w-4 h-4 mr-2" /> Save Content</Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Team Members</h2>
          <Button onClick={() => { setEditingMemberId(0); setMemberForm({ sort_order: 0 }); }}>
            <Plus className="w-4 h-4 mr-2" /> Add Member
          </Button>
        </div>

        {editingMemberId !== null && (
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={memberForm.name || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Photo</Label>
                  <ImageField
                    value={memberForm.image_url === '/placeholder.svg' ? '' : memberForm.image_url || ''}
                    onChange={(url) => setMemberForm({ ...memberForm, image_url: url })}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Role (English)</Label>
                  <Input
                    value={memberForm.role_en || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, role_en: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Role (Amharic)</Label>
                  <Input
                    value={memberForm.role_am || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, role_am: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Bio (English)</Label>
                  <Textarea
                    value={memberForm.bio_en || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, bio_en: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Bio (Amharic)</Label>
                  <Textarea
                    value={memberForm.bio_am || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, bio_am: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleSaveMember}><Save className="w-4 h-4 mr-2" /> Save Member</Button>
                <Button variant="outline" onClick={() => { setEditingMemberId(null); setMemberForm({}); }}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {teamMembers?.map((member) => (
            <Card key={member.id}>
              <CardContent className="pt-6 flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {member.image_url ? <img src={member.image_url} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-200" />}
                  </div>
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role_en}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditMember(member)}>Edit</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteMember(member.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const NAV = [
  { value: 'home', label: 'Home', icon: Home },
  { value: 'services', label: 'Services', icon: Briefcase },
  { value: 'about', label: 'About & team', icon: Info },
  { value: 'pricing', label: 'Pricing', icon: CreditCard },
  { value: 'testimonials', label: 'Testimonials', icon: Users },
  { value: 'contact', label: 'Contact info', icon: Phone },
  { value: 'text', label: 'Page text', icon: Type },
] as const;

const Admin: React.FC = () => {
  const { session, signOut } = useAuth();
  const { isAdmin, isDbAdmin, loading } = useIsAdmin();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
  }

  if (!session || !isAdmin) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3">
          <h1 className="text-lg font-semibold text-foreground">BROOK AI Admin</h1>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <a href="/" target="_blank" rel="noreferrer"><ExternalLink className="mr-2 h-4 w-4" /> View site</a>
            </Button>
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-8">
        {!isDbAdmin && (
          <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
            <p>
              You can see the admin, but the database does not know this account as an admin yet, so saving will fail. Run <code className="rounded bg-muted px-1">supabase-editable-content.sql</code> in the Supabase SQL editor (the last lines add your admin role).
            </p>
          </div>
        )}

        <Tabs defaultValue="home" orientation="vertical" className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <TabsList className="flex h-auto w-full flex-row gap-1 self-start overflow-x-auto bg-transparent p-0 md:sticky md:top-24 md:flex-col md:items-stretch md:overflow-visible">
            {NAV.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className="shrink-0 justify-start gap-2.5 rounded-lg px-3 py-2.5 data-[state=active]:bg-secondary data-[state=active]:shadow-none">
                <Icon className="h-4 w-4" /> {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="min-w-0">
            <TabsContent value="home" className="mt-0"><HomeTab /></TabsContent>
            <TabsContent value="services" className="mt-0"><ServicesTab /></TabsContent>
            <TabsContent value="about" className="mt-0"><AboutTab /></TabsContent>
            <TabsContent value="pricing" className="mt-0"><PricingTab /></TabsContent>
            <TabsContent value="testimonials" className="mt-0"><TestimonialsTab /></TabsContent>
            <TabsContent value="contact" className="mt-0"><ContactInfoTab /></TabsContent>
            <TabsContent value="text" className="mt-0"><ContentEditor /></TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
