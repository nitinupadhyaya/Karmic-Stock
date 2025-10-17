import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
  try {
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Missing Supabase environment variables');
    }

    const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'

    const { data: allHabits, error: allError } = await supabaseAdmin
    .from('user_habits')
    .select('id, is_active, end_date, shares_allocated, start_date');

    console.log('DEBUG → allHabits count:', allHabits?.length);
    console.log('DEBUG → sample habits:', allHabits?.slice(0, 5));

    // --- 1. Find expired habits ---
    const { data: expiredHabits, error: habitError } = await supabaseAdmin
      .from('user_habits')
      .select('*')
      .eq('is_active', false)
      .or('shares_allocated.eq.0,shares_allocated.is.null')
      .filter('end_date', 'lte', today);

    if (habitError) throw habitError;

    console.log('DEBUG → Today:', today);
    console.log('DEBUG → expiredHabits:', expiredHabits);

    if (!expiredHabits || expiredHabits.length === 0) {
      return NextResponse.json(
        { message: 'No unconverted expired habits found' },
        { status: 200 }
      );
    }

    // --- 2. For each expired habit, compute stock value from daily_entries ---
    for (const habit of expiredHabits) {
      const userHabitId = habit.id;
      const userId = habit.user_id;

      const { data: entries, error: entriesError } = await supabaseAdmin
        .from('daily_entries')
        .select('credits, debits')
        .eq('user_habit_id', userHabitId)
        .eq('user_id', userId);

      if (entriesError) throw entriesError;

      const totalCredits = entries.reduce((sum, e) => sum + (e.credits ?? 0), 0);
      const totalDebits = entries.reduce((sum, e) => sum + (e.debits ?? 0), 0);
      const stockValue = totalCredits - totalDebits;

      // --- 3. Create stock entry if not exists ---
      const { data: existingStock } = await supabaseAdmin
        .from('user_stocks')
        .select('id')
        .eq('user_habit_id', userHabitId)
        .maybeSingle();

      if (!existingStock) {
        const { error: insertError } = await supabaseAdmin
          .from('user_stocks')
          .insert({
            user_id: userId,
            user_habit_id: userHabitId,
            quantity: 108,
            stock_value: stockValue,
          });

        if (insertError) throw insertError;

        // --- 4. Update habit to mark it as converted ---
        await supabaseAdmin
          .from('user_habits')
          .update({ shares_allocated: 108 })
          .eq('id', userHabitId);
      }
    }

    return NextResponse.json(
      { message: 'Expired habits successfully converted to stocks.' },
      { status: 200 }
    );
  } catch (err) {
    console.error('Conversion error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


