import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://qkygmhohdxaohezefjxb.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_lZb_76_sLVEQg4LfqeP6Lg_9gWljY1Y';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

