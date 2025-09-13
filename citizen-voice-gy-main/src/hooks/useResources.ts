import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Resource {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string | null;
  resource_data: any;
  created_at: string;
  updated_at: string;
}

export const useResources = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const { toast } = useToast();

  const fetchResources = async () => {
    try {
      const { data, error } = await supabase
        .from('resources')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setResources(data || []);
    } catch (error) {
      console.error('Error fetching resources:', error);
      toast({
        title: "Error",
        description: "Failed to fetch resources",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const syncResources = async () => {
    setSyncing(true);
    try {
      const { data, error } = await supabase.functions.invoke('resources-sync');

      if (error) throw error;

      toast({
        title: "Success", 
        description: `Synced ${data?.count || 0} resources from live APIs`,
      });

      // Refresh the local data
      await fetchResources();
    } catch (error) {
      console.error('Error syncing resources:', error);
      toast({
        title: "Sync Error",
        description: "Failed to sync with live APIs. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Auto-sync if no resources are found
  useEffect(() => {
    if (!loading && resources.length === 0) {
      syncResources();
    }
  }, [loading, resources.length]);

  return {
    resources,
    loading,
    syncing,
    syncResources,
    refetch: fetchResources,
  };
};