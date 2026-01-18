import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/services/supabase';
import { Entity, CreateEntityForm } from '@/types';
import { useAuthStore } from '@/store/authStore';

const ENTITIES_QUERY_KEY = 'entities';

// Fetch all entities for the current user
export function useEntities() {
  const user = useAuthStore((state) => state.user);
  
  return useQuery({
    queryKey: [ENTITIES_QUERY_KEY, user?.id],
    queryFn: async (): Promise<Entity[]> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('entities')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });
}

// Fetch a single entity by ID
export function useEntity(entityId: string) {
  const user = useAuthStore((state) => state.user);
  
  return useQuery({
    queryKey: [ENTITIES_QUERY_KEY, entityId],
    queryFn: async (): Promise<Entity> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('entities')
        .select('*')
        .eq('id', entityId)
        .eq('user_id', user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!user && !!entityId,
  });
}

// Create a new entity
export function useCreateEntity() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async (entityData: CreateEntityForm): Promise<Entity> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('entities')
        .insert({
          ...entityData,
          user_id: user.id,
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidate entities query to refetch
      queryClient.invalidateQueries({ queryKey: [ENTITIES_QUERY_KEY, user?.id] });
    },
  });
}

// Update an entity
export function useUpdateEntity() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async ({
      id,
      ...updateData
    }: Partial<Entity> & { id: string }): Promise<Entity> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('entities')
        .update({
          ...updateData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      // Update cached queries
      queryClient.setQueryData([ENTITIES_QUERY_KEY, data.id], data);
      queryClient.invalidateQueries({ queryKey: [ENTITIES_QUERY_KEY, user?.id] });
    },
  });
}

// Delete an entity
export function useDeleteEntity() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async (entityId: string): Promise<void> => {
      if (!user) throw new Error('User not authenticated');
      
      const { error } = await supabase
        .from('entities')
        .delete()
        .eq('id', entityId)
        .eq('user_id', user.id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      // Invalidate entities query to refetch
      queryClient.invalidateQueries({ queryKey: [ENTITIES_QUERY_KEY, user?.id] });
    },
  });
}