import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { useEffect } from 'react';
import { testimonials as staticTestimonials, pricingPlans as staticPricingPlans, contactInfo as staticContactInfo, heroContent as staticHeroContent, services as staticServices, aboutContent as staticAboutContent, teamMembers as staticTeamMembers } from '@/config/content';

// Types
export interface Testimonial {
  id: number;
  name: string;
  role_en: string;
  role_am: string;
  content_en: string;
  content_am: string;
  rating: number;
  created_at?: string;
}

export interface ContactInfo {
  id: number;
  location_en: string;
  location_am: string;
  address_en: string;
  address_am: string;
  email: string;
  phone: string;
  hours_en: string;
  hours_am: string;
  updated_at?: string;
}

export interface PricingPlan {
  id: string;
  name_en: string;
  name_am: string;
  description_en: string;
  description_am: string;
  price: string;
  currency: string;
  period_en: string;
  period_am: string;
  features_en: string[];
  features_am: string[];
  highlighted: boolean;
  sort_order: number;
}

export interface HomeContent {
  id: number;
  badge_en: string;
  badge_am: string;
  title_en: string;
  title_am: string;
  highlight_en: string;
  highlight_am: string;
  subtitle_en: string;
  subtitle_am: string;
  cta_primary_en: string;
  cta_primary_am: string;
  cta_secondary_en: string;
  cta_secondary_am: string;
  created_at?: string;
}

export interface ServicesContent {
  id: number;
  title_en: string;
  title_am: string;
  description_en: string;
  description_am: string;
  created_at?: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title_en: string;
  title_am: string;
  short_desc_en: string;
  short_desc_am: string;
  full_desc_en: string;
  full_desc_am: string;
  features_en: string[];
  features_am: string[];
  sort_order: number;
  created_at?: string;
}

export interface AboutContent {
  id: number;
  title_en: string;
  title_am: string;
  description_en: string;
  description_am: string;
  mission_title_en: string;
  mission_title_am: string;
  mission_content_en: string;
  mission_content_am: string;
  vision_title_en: string;
  vision_title_am: string;
  vision_content_en: string;
  vision_content_am: string;
  created_at?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role_en: string;
  role_am: string;
  bio_en: string;
  bio_am: string;
  image_url: string;
  sort_order: number;
  created_at?: string;
}


// Helper to map static data to DB format
const mapStaticTestimonials = (): Testimonial[] => {
  return staticTestimonials.map(t => ({
    id: t.id,
    name: t.name,
    role_en: t.role.en,
    role_am: t.role.am,
    content_en: t.content.en,
    content_am: t.content.am,
    rating: t.rating,
  }));
};

const mapStaticPricingPlans = (): PricingPlan[] => {
  return staticPricingPlans.map((p, index) => ({
    id: p.id,
    name_en: p.name.en,
    name_am: p.name.am,
    description_en: p.description.en,
    description_am: p.description.am,
    price: p.price,
    currency: p.currency,
    period_en: p.period.en,
    period_am: p.period.am,
    features_en: p.features.en,
    features_am: p.features.am,
    highlighted: p.highlighted,
    sort_order: index,
  }));
};

const mapStaticHomeContent = (): HomeContent => ({
  id: 1,
  badge_en: staticHeroContent.badge.en,
  badge_am: staticHeroContent.badge.am,
  title_en: staticHeroContent.title.en,
  title_am: staticHeroContent.title.am,
  highlight_en: staticHeroContent.highlight.en,
  highlight_am: staticHeroContent.highlight.am,
  subtitle_en: staticHeroContent.subtitle.en,
  subtitle_am: staticHeroContent.subtitle.am,
  cta_primary_en: staticHeroContent.cta.primary.en,
  cta_primary_am: staticHeroContent.cta.primary.am,
  cta_secondary_en: staticHeroContent.cta.secondary.en,
  cta_secondary_am: staticHeroContent.cta.secondary.am,
});

const mapStaticServicesContent = (): ServicesContent => ({
  id: 1,
  title_en: "Our Services",
  title_am: "አገልግሎቶቻችን",
  description_en: "Comprehensive AI and technology solutions designed to accelerate your business growth and digital transformation.",
  description_am: "የንግድ እድገትዎን እና ዲጂታል ለውጥን ለማፋጠን የተነደፉ ሁሉን አቀፍ AI እና የቴክኖሎጂ መፍትሄዎች።",
});

const mapStaticServiceItems = (): ServiceItem[] => {
  return staticServices.map((s, index) => ({
    id: s.id,
    icon: s.icon,
    title_en: s.title.en,
    title_am: s.title.am,
    short_desc_en: s.shortDesc.en,
    short_desc_am: s.shortDesc.am,
    full_desc_en: s.fullDesc.en,
    full_desc_am: s.fullDesc.am,
    features_en: s.features.en,
    features_am: s.features.am,
    sort_order: index,
  }));
};

const mapStaticAboutContent = (): AboutContent => ({
  id: 1,
  title_en: "About",
  title_am: "ስለ",
  description_en: "We are Ethiopia's pioneering AI agency, dedicated to transforming businesses through innovative technology solutions and strategic consulting.",
  description_am: "የኢትዮጵያ ቀዳሚ AI ኤጀንሲ ነን፣ ንግዶችን በፈጠራ ቴክኖሎጂ መፍትሄዎች እና ስትራቴጂካዊ አማካሪነት ለመቀየር ቆርጠናል።",
  mission_title_en: staticAboutContent.mission.title.en,
  mission_title_am: staticAboutContent.mission.title.am,
  mission_content_en: staticAboutContent.mission.content.en,
  mission_content_am: staticAboutContent.mission.content.am,
  vision_title_en: staticAboutContent.vision.title.en,
  vision_title_am: staticAboutContent.vision.title.am,
  vision_content_en: staticAboutContent.vision.content.en,
  vision_content_am: staticAboutContent.vision.content.am,
});

const mapStaticTeamMembers = (): TeamMember[] => {
  return staticTeamMembers.map((m, index) => ({
    id: m.id,
    name: m.name,
    role_en: m.role.en,
    role_am: m.role.am,
    bio_en: m.bio.en,
    bio_am: m.bio.am,
    image_url: m.image,
    sort_order: index,
  }));
};

const mapStaticContactInfo = (): ContactInfo => ({
  id: 1,
  location_en: staticContactInfo.location.en,
  location_am: staticContactInfo.location.am,
  address_en: staticContactInfo.address.en,
  address_am: staticContactInfo.address.am,
  email: staticContactInfo.email,
  phone: staticContactInfo.phone,
  hours_en: staticContactInfo.hours.en,
  hours_am: staticContactInfo.hours.am,
});

// Testimonials hooks
export const useTestimonials = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('testimonials-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'testimonials' }, () => {
        queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticTestimonials();
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.warn("Error fetching testimonials, using static fallback:", error);
          return [] as Testimonial[];
        }

        if (!data || data.length === 0) {
          return [] as Testimonial[];
        }

        return data as Testimonial[];
      } catch (e) {
        console.warn("Exception fetching testimonials, using fallback", e);
        return [] as Testimonial[];
      }
    },
    staleTime: 1000 * 60,
  });
};

export const useUpdateTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (testimonial: Testimonial) => {
      const { error } = await supabase.from('testimonials').upsert(testimonial);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  });
};

export const useCreateTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (testimonial: Omit<Testimonial, 'id' | 'created_at'>) => {
      const { error } = await supabase.from('testimonials').insert(testimonial);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  });
};

export const useDeleteTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  });
};

// Contact Info hooks
export const useContactInfo = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('contact-info-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contact_info' }, () => {
        queryClient.invalidateQueries({ queryKey: ['contact-info'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['contact-info'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticContactInfo();
      try {
        const { data, error } = await supabase
          .from('contact_info')
          .select('*')
          .maybeSingle();

        if (error || !data) {
          console.warn("Error/No data for contact info, using fallback");
          return mapStaticContactInfo();
        }
        return data as ContactInfo;
      } catch (e) {
        return mapStaticContactInfo();
      }
    },
    placeholderData: mapStaticContactInfo(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateContactInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (info: ContactInfo) => {
      const { error } = await supabase
        .from('contact_info')
        .upsert({ ...info, id: 1 });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['contact-info'] }),
  });
};

// Pricing Plans hooks
export const usePricingPlans = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('pricing-plans-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pricing_plans' }, () => {
        queryClient.invalidateQueries({ queryKey: ['pricing-plans'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['pricing-plans'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticPricingPlans();
      try {
        const { data, error } = await supabase
          .from('pricing_plans')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) {
          console.warn("Error fetching pricing plans, using fallback:", error);
          return mapStaticPricingPlans();
        }

        if (!data || data.length === 0) {
          return mapStaticPricingPlans();
        }
        return data as PricingPlan[];
      } catch (e) {
        console.warn("Exception fetching pricing, using fallback", e);
        return mapStaticPricingPlans();
      }
    },
    placeholderData: mapStaticPricingPlans(),
    staleTime: 1000 * 60,
  });
};

export const useUpdatePricingPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (plan: PricingPlan) => {
      const { error } = await supabase.from('pricing_plans').upsert(plan);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pricing-plans'] }),
  });
};

export const useCreatePricingPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (plan: Omit<PricingPlan, 'id'> & { id: string }) => {
      const { error } = await supabase.from('pricing_plans').insert(plan);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pricing-plans'] }),
  });
};

export const useDeletePricingPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('pricing_plans').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pricing-plans'] }),
  });
};

// Home / Services / About / Team content
// These sections now use real database tables (home_content, services_content, service_items, about_content, team_members).

// Helper for tables not present in generated Database types without using `any`
interface UntypedQueryResult {
  data: unknown;
  error: unknown;
}
interface UntypedTableClient {
  select: (columns: string) => {
    maybeSingle: () => Promise<UntypedQueryResult>;
    order: (col: string, opts: { ascending: boolean }) => Promise<UntypedQueryResult>;
  };
  upsert: (values: unknown) => Promise<{ error: unknown }>;
  insert: (values: unknown) => Promise<{ error: unknown }>;
  delete: () => { eq: (col: string, val: unknown) => Promise<{ error: unknown }> };
}
const fromTable = (table: string): UntypedTableClient =>
  (supabase as unknown as { from: (t: string) => UntypedTableClient }).from(table);

// Home Content Hooks
export const useHomeContent = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('home-content-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'home_content' }, () => {
        queryClient.invalidateQueries({ queryKey: ['home-content'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['home-content'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticHomeContent();
      try {
        const { data, error } = await fromTable('home_content')
          .select('*')
          .maybeSingle();

        if (error || !data) {
          console.warn("Error/No data for home content, using fallback");
          return mapStaticHomeContent();
        }
        return data as HomeContent;
      } catch (e) {
        return mapStaticHomeContent();
      }
    },
    placeholderData: mapStaticHomeContent(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateHomeContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: HomeContent) => {
      const { error } = await fromTable('home_content').upsert({ ...content, id: 1 });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['home-content'] }),
  });
};

// Services Content Hooks
export const useServicesContent = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('services-content-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'services_content' }, () => {
        queryClient.invalidateQueries({ queryKey: ['services-content'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['services-content'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticServicesContent();
      try {
        const { data, error } = await fromTable('services_content')
          .select('*')
          .maybeSingle();

        if (error || !data) {
          return mapStaticServicesContent();
        }
        return data as ServicesContent;
      } catch (e) {
        return mapStaticServicesContent();
      }
    },
    placeholderData: mapStaticServicesContent(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateServicesContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: ServicesContent) => {
      const { error } = await fromTable('services_content').upsert({ ...content, id: 1 });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services-content'] }),
  });
};

// Service Items Hooks
export const useServiceItems = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('service-items-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'service_items' }, () => {
        queryClient.invalidateQueries({ queryKey: ['service-items'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['service-items'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticServiceItems();
      try {
        const { data, error } = await fromTable('service_items')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error || !data || (data as ServiceItem[]).length === 0) {
          return mapStaticServiceItems();
        }
        return data as ServiceItem[];
      } catch (e) {
        return mapStaticServiceItems();
      }
    },
    placeholderData: mapStaticServiceItems(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateServiceItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: ServiceItem) => {
      const { error } = await fromTable('service_items').upsert(item);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['service-items'] }),
  });
};

export const useCreateServiceItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: ServiceItem) => {
      const { error } = await fromTable('service_items').insert(item);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['service-items'] }),
  });
};

export const useDeleteServiceItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await fromTable('service_items').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['service-items'] }),
  });
};

// About Content Hooks
export const useAboutContent = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('about-content-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'about_content' }, () => {
        queryClient.invalidateQueries({ queryKey: ['about-content'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['about-content'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticAboutContent();
      try {
        const { data, error } = await fromTable('about_content')
          .select('*')
          .maybeSingle();

        if (error || !data) {
          return mapStaticAboutContent();
        }
        return data as AboutContent;
      } catch (e) {
        return mapStaticAboutContent();
      }
    },
    placeholderData: mapStaticAboutContent(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateAboutContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: AboutContent) => {
      const { error } = await fromTable('about_content').upsert({ ...content, id: 1 });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['about-content'] }),
  });
};

// Team Members Hooks
export const useTeamMembers = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('team-members-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'team_members' }, () => {
        queryClient.invalidateQueries({ queryKey: ['team-members'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['team-members'],
    queryFn: async () => {
      if (!isSupabaseConfigured) return mapStaticTeamMembers();
      try {
        const { data, error } = await fromTable('team_members')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error || !data || (data as TeamMember[]).length === 0) {
          return mapStaticTeamMembers();
        }
        return data as TeamMember[];
      } catch (e) {
        return mapStaticTeamMembers();
      }
    },
    placeholderData: mapStaticTeamMembers(),
    staleTime: 1000 * 60,
  });
};

export const useUpdateTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (member: TeamMember) => {
      const { error } = await fromTable('team_members').upsert(member);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team-members'] }),
  });
};

export const useCreateTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (member: Omit<TeamMember, 'id' | 'created_at'>) => {
      const { error } = await fromTable('team_members').insert(member);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team-members'] }),
  });
};

export const useDeleteTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await fromTable('team_members').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team-members'] }),
  });
};

