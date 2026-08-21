import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xtlmavwyustrwjnbmikr.supabase.co';
const supabaseAnonKey = 'sb_publishable_ur8X5AQcepdRxW2pn-O_fQ_LJABr_';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);s