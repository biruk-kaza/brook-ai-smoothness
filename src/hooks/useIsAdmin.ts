import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { isAllowlistedAdmin } from '@/lib/admin';

/**
 * isAdmin      – show admin links and the admin screen.
 * isDbAdmin    – the database also recognises this user as admin, so saving will work.
 */
export const useIsAdmin = () => {
  const { user, loading } = useAuth();

  const role = useQuery({
    queryKey: ['has-admin-role', user?.id],
    enabled: !!user,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('has_role', { _user_id: user!.id, _role: 'admin' });
      return error ? false : data === true;
    },
  });

  const isDbAdmin = role.data === true;
  const isAdmin = !!user && (isDbAdmin || isAllowlistedAdmin(user.email));

  return { isAdmin, isDbAdmin, loading: loading || (!!user && role.isLoading) };
};
