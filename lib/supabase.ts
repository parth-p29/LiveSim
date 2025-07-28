import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://mfypxwlvypakpsittuct.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1meXB4d2x2eXBha3BzaXR0dWN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2OTI1NTYsImV4cCI6MjA2NTI2ODU1Nn0.bLirBwSQjLxUTCfeoC49cjYKpWMsVVeRYYU2mzGJKtA";
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
