import { NextRequest, NextResponse } from 'next/server';
import { createClient} from '@supabase/supabase-js';
import type { User } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Add this to .env.local
);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    if (body.event === 'payment.captured') {
      const { id: razorpay_payment_id } = body;
      const email = body.payload.payment.entity.email;
      
      // Find user by email using admin API
      const { data: users } = await supabaseAdmin.auth.admin.listUsers();
      const targetUser = users?.users.find((u: User) => u.email === email);
      //const targetUser = users?.users.find((u: User) => u.email === email); 

    
      if (targetUser?.id) {
        const { error } = await supabaseAdmin
          .from('program_enrollments')
          .insert({
            user_id: targetUser.id,
            razorpay_payment_id,
            pricing_tier: 'self_paced'
          });
        
        if (error) {
          console.error('Enrollment error:', error);
        }
      }
    }
    
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}


