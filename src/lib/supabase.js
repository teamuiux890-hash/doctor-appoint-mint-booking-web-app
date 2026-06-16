import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://anriqbaqqvufhmvafixc.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFucmlxYmFxcXZ1ZmhtdmFmaXhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1ODAwNDEsImV4cCI6MjA5NzE1NjA0MX0.MvRQHcHGnb4GnTE1WvPTe1NHkmq6Rh_ErL7qLWK7tKU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
