import { createClient } from '@supabase/supabase-js';

let supabaseClient: ReturnType<typeof createClient> | null = null;

function getSupabaseClient() {
  if (!supabaseClient) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn('Supabase environment variables not configured. Admin features will not work.');
      // Return a mock client that throws on use
      return null as any;
    }
    
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return supabaseClient;
}

export const supabase = new Proxy({} as ReturnType<typeof createClient>, {
  get(target, prop) {
    const client = getSupabaseClient();
    if (!client) {
      throw new Error('Supabase not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.');
    }
    return (client as any)[prop];
  }
});

function isPlaceholderValue(value: string | undefined): boolean {
  if (!value || value === '') return true;
  const placeholderPatterns = [
    'your_supabase_project_url',
    'your_supabase_anon_key',
    'your_supabase_service_role_key',
    'your-project.supabase.co',
    'your_anon_key',
    'your_service_role_key',
  ];
  return placeholderPatterns.some(pattern => value.includes(pattern));
}

export const createServerSupabaseClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !serviceRoleKey || isPlaceholderValue(supabaseUrl) || isPlaceholderValue(serviceRoleKey)) {
    console.warn('Supabase server environment variables not configured. Using mock client.');
    // Return a mock client that returns empty data for all queries
    return {
      from: () => ({
        select: () => ({
          eq: () => ({
            single: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
            order: () => Promise.resolve({ data: [], error: null }),
          }),
          order: () => Promise.resolve({ data: [], error: null }),
        }),
        insert: () => ({
          select: () => ({
            single: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
          }),
        }),
        update: () => ({
          eq: () => ({
            select: () => ({
              single: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
            }),
          }),
        }),
        delete: () => ({
          eq: () => Promise.resolve({ error: { message: 'Supabase not configured' } }),
        }),
      }),
      storage: {
        from: () => ({
          upload: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
          remove: () => Promise.resolve({ error: { message: 'Supabase not configured' } }),
          getPublicUrl: () => ({ data: { publicUrl: '' } }),
        }),
      },
      auth: {
        getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        signInWithPassword: () => Promise.resolve({ error: { message: 'Supabase not configured' } }),
        signOut: () => Promise.resolve({ error: { message: 'Supabase not configured' } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      },
    } as any;
  }
  
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

export async function uploadFile(
  bucket: string,
  path: string,
  file: File,
  options?: { upsert?: boolean }
): Promise<{ url: string; path: string } | { error: string }> {
  const client = getSupabaseClient();
  if (!client) return { error: 'Supabase not configured' };
  
  const { data, error } = await client.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: options?.upsert ?? false,
    });

  if (error) {
    return { error: error.message };
  }

  const { data: urlData } = client.storage.from(bucket).getPublicUrl(data.path);
  
  return { url: urlData.publicUrl, path: data.path };
}

export async function deleteFile(bucket: string, path: string): Promise<{ error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { error: 'Supabase not configured' };
  
  const { error } = await client.storage.from(bucket).remove([path]);
  return { error: error?.message };
}

export function getPublicUrl(bucket: string, path: string): string {
  const client = getSupabaseClient();
  if (!client) return '';
  
  const { data } = client.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}