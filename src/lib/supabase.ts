import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jsskgxstymunbavjuvss.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impzc2tneHN0eW11bmJhdmp1dnNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMzQ4NDEsImV4cCI6MjA3OTkxMDg0MX0.SBcnZz1qcqEUY_-HWgOUf52vYta9CsBroqNqw3SQq1k";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
