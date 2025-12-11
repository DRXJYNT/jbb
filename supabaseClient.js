// supabaseClient.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL = "https://vxyqgqxvwowvnjqtsrfp.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ4eXFncXh2d293dm5qcXRzcmZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0MzYyODgsImV4cCI6MjA4MTAxMjI4OH0.MGq-dd1EF_1DCHQuygHZthgRAfEoJ3MfmlI_7A6-BmA"

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
