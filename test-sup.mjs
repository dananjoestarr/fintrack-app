import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://oyncwxiszpcdjdykpbev.supabase.co';
const supabaseAnonKey = 'sb_publishable_ljmgaW1GTsxDjKhG-zxSKQ_XsS8lUYA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { data, error } = await supabase.from('transactions').select('*');
  console.log("Error object:", error);
  console.log("Stringified:", JSON.stringify(error));
}
test();
