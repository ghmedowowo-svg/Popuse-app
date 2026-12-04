import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gvjnkkcbmsbhayhkoodh.supabase.co';
const supabaseAnonKey = 'sb_publishable_xRAyprDAaRaQFOsf2xRVTQ_Y2IR-gj2';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);