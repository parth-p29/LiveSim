// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Simulation from "../../helpers/simulation.js";
import usernames from "../../../../assets/users/usernames.json" assert { type: "json" };

console.info('server started');

const supabaseUrl = 'https://mfypxwlvypakpsittuct.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1meXB4d2x2eXBha3BzaXR0dWN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2OTI1NTYsImV4cCI6MjA2NTI2ODU1Nn0.bLirBwSQjLxUTCfeoC49cjYKpWMsVVeRYYU2mzGJKtA'
const supabase = createClient(
  supabaseUrl!,
  supabaseAnonKey!
);


Deno.serve(async (req)=>{
  const { name } = await req.json();

  const data = usernames;

  const simulator = new Simulation(supabase, data);
  const users = simulator.printUsers();

  const sdata = {
    message: `Hello doggy ${name}!`,
    users: data,
  };
  return new Response(JSON.stringify(sdata), {
    headers: {
      'Content-Type': 'application/json',
      'Connection': 'keep-alive'
    }
  });
});
