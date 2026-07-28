import { createClient } from '@supabase/supabase-js';

const meta = import.meta as any;

const SUPABASE_URL = 
  (typeof meta !== 'undefined' && meta.env?.VITE_SUPABASE_URL) || 
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_URL) || 
  (typeof process !== 'undefined' && process.env?.SUPABASE_URL) || 
  'https://fhikehwfuqlvpajivgae.supabase.co';

const SUPABASE_ANON_KEY = 
  (typeof meta !== 'undefined' && meta.env?.VITE_SUPABASE_ANON_KEY) || 
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_ANON_KEY) || 
  (typeof process !== 'undefined' && process.env?.SUPABASE_ANON_KEY) || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoaWtlaHdmdXFsdnBhaml2Z2FlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyMzU1MTEsImV4cCI6MjEwMDgxMTUxMX0.2pKLFKn-7m1MN04yKpUlmBFNxV8H_VEoGYrsbZeL8Zc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
