import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://anriqbaqqvufhmvafixc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFucmlxYmFxcXZ1ZmhtdmFmaXhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1ODAwNDEsImV4cCI6MjA5NzE1NjA0MX0.MvRQHcHGnb4GnTE1WvPTe1NHkmq6Rh_ErL7qLWK7tKU';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log('Testing Supabase connection...');
  console.log('URL:', supabaseUrl);
  
  try {
    const { data, error } = await supabase.from('appointments').select('id').limit(1);
    
    if (error) {
      if (error.code === '42P01') {
        console.log('WARNING: Table "appointments" does not exist yet.');
        console.log('Run the SQL from the setup guide in your Supabase Dashboard SQL Editor.');
      } else {
        console.log('Error:', error.message, '(code:', error.code + ')');
      }
    } else {
      console.log('SUCCESS: Connected! Table "appointments" exists. Found', data.length, 'row(s).');
    }
  } catch (err) {
    console.error('Connection failed:', err.message);
  }
}

testConnection();
