import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/services/supabase';
import { Barcode, CreateBarcodeForm } from '@/types';
import { useAuthStore } from '@/store/authStore';

const BARCODES_QUERY_KEY = 'barcodes';

// Fetch all barcodes for a specific entity
export function useBarcodes(entityId: string) {
  const user = useAuthStore((state) => state.user);
  
  return useQuery({
    queryKey: [BARCODES_QUERY_KEY, entityId],
    queryFn: async (): Promise<Barcode[]> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('barcodes')
        .select(`
          *,
          entities!inner(
            id,
            user_id
          )
        `)
        .eq('entity_id', entityId)
        .eq('entities.user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!user && !!entityId,
  });
}

// Fetch a single barcode by ID
export function useBarcode(barcodeId: string) {
  const user = useAuthStore((state) => state.user);
  
  return useQuery({
    queryKey: [BARCODES_QUERY_KEY, barcodeId],
    queryFn: async (): Promise<Barcode> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('barcodes')
        .select(`
          *,
          entities!inner(
            id,
            user_id
          )
        `)
        .eq('id', barcodeId)
        .eq('entities.user_id', user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!user && !!barcodeId,
  });
}

// Get all barcodes for the current user (across all entities)
export function useAllUserBarcodes() {
  const user = useAuthStore((state) => state.user);
  
  return useQuery({
    queryKey: [BARCODES_QUERY_KEY, 'all', user?.id],
    queryFn: async (): Promise<(Barcode & { entity_name: string })[]> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('barcodes')
        .select(`
          *,
          entities!inner(
            id,
            name,
            user_id
          )
        `)
        .eq('entities.user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      return (data || []).map(item => ({
        ...item,
        entity_name: item.entities.name,
      }));
    },
    enabled: !!user,
  });
}

// Create a new barcode
export function useCreateBarcode() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async ({
      entityId,
      ...barcodeData
    }: CreateBarcodeForm & { entityId: string }): Promise<Barcode> => {
      if (!user) throw new Error('User not authenticated');
      
      // First verify user owns the entity
      const { data: entity, error: entityError } = await supabase
        .from('entities')
        .select('id')
        .eq('id', entityId)
        .eq('user_id', user.id)
        .single();
      
      if (entityError || !entity) {
        throw new Error('Entity not found or access denied');
      }
      
      const { data, error } = await supabase
        .from('barcodes')
        .insert({
          ...barcodeData,
          entity_id: entityId,
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, data.entity_id] 
      });
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, 'all', user?.id] 
      });
    },
  });
}

// Update a barcode
export function useUpdateBarcode() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async ({
      id,
      ...updateData
    }: Partial<Barcode> & { id: string }): Promise<Barcode> => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('barcodes')
        .update({
          ...updateData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select(`
          *,
          entities!inner(
            id,
            user_id
          )
        `)
        .eq('entities.user_id', user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      // Update cached queries
      queryClient.setQueryData([BARCODES_QUERY_KEY, data.id], data);
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, data.entity_id] 
      });
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, 'all', user?.id] 
      });
    },
  });
}

// Delete a barcode
export function useDeleteBarcode() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  
  return useMutation({
    mutationFn: async (barcodeId: string): Promise<{ entityId: string }> => {
      if (!user) throw new Error('User not authenticated');
      
      // First get the barcode to know which entity it belongs to
      const { data: barcode, error: fetchError } = await supabase
        .from('barcodes')
        .select(`
          id,
          entity_id,
          entities!inner(
            user_id
          )
        `)
        .eq('id', barcodeId)
        .eq('entities.user_id', user.id)
        .single();
      
      if (fetchError || !barcode) {
        throw new Error('Barcode not found or access denied');
      }
      
      const { error } = await supabase
        .from('barcodes')
        .delete()
        .eq('id', barcodeId);
      
      if (error) throw error;
      
      return { entityId: barcode.entity_id };
    },
    onSuccess: ({ entityId }) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, entityId] 
      });
      queryClient.invalidateQueries({ 
        queryKey: [BARCODES_QUERY_KEY, 'all', user?.id] 
      });
    },
  });
}