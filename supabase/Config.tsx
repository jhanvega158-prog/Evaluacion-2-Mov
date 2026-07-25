import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
export const supabase = createClient(
    'https://kxjqkzcpkqfyfsluooak.supabase.co', 
    'sb_publishable_e7Xpr9VkbHIECxHE5tGN3w_uhZxWEAh')