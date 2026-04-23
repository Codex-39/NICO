import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ddcgkzdgsanhpldjcgzp.supabase.co"
const supabaseAnonKey = "sb_publishable_yaPbAdX0uFBzdhGH1eJ9FQ_V11DjlUV"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)