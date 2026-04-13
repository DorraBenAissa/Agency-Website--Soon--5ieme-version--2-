import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;
export const supabase = createClient(supabaseUrl, publicAnonKey);

export const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-9b9e1f97`;
