export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          analysis: string | null
          created_at: string | null
          id: number
          task_type: string | null
          title: string | null
          url: string | null
          user_id: string | null
        }
        Insert: {
          analysis?: string | null
          created_at?: string | null
          id?: number
          task_type?: string | null
          title?: string | null
          url?: string | null
          user_id?: string | null
        }
        Update: {
          analysis?: string | null
          created_at?: string | null
          id?: number
          task_type?: string | null
          title?: string | null
          url?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      blog_categories: {
        Row: {
          blog_id: string
          category_id: string
        }
        Insert: {
          blog_id: string
          category_id: string
        }
        Update: {
          blog_id?: string
          category_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_categories_blog_id_fkey"
            columns: ["blog_id"]
            isOneToOne: false
            referencedRelation: "blogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_reads: {
        Row: {
          blog_id: string | null
          credits: number | null
          duration: number | null
          id: string
          read_at: string | null
          user_id: string | null
        }
        Insert: {
          blog_id?: string | null
          credits?: number | null
          duration?: number | null
          id?: string
          read_at?: string | null
          user_id?: string | null
        }
        Update: {
          blog_id?: string | null
          credits?: number | null
          duration?: number | null
          id?: string
          read_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_reads_blog_id_fkey"
            columns: ["blog_id"]
            isOneToOne: false
            referencedRelation: "blogs"
            referencedColumns: ["id"]
          },
        ]
      }
      blogs: {
        Row: {
          author_id: string | null
          cover_url: string | null
          created_at: string | null
          excerpt: string | null
          id: string
          reading_time: number | null
          slug: string
          source_url: string
          spiritual_reflection: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          author_id?: string | null
          cover_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          reading_time?: number | null
          slug: string
          source_url: string
          spiritual_reflection?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          cover_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          reading_time?: number | null
          slug?: string
          source_url?: string
          spiritual_reflection?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          id: string
          name: string
        }
        Insert: {
          id?: string
          name: string
        }
        Update: {
          id?: string
          name?: string
        }
        Relationships: []
      }
      daily_checkins: {
        Row: {
          created_at: string | null
          day_number: number
          id: string
          mood_score: number | null
          program_code: string
          sleep_quality: number | null
          small_win: string | null
          submitted_at: string | null
          trigger_summary: string | null
          urge_to_contact: number | null
          user_id: string | null
          week: number
        }
        Insert: {
          created_at?: string | null
          day_number: number
          id?: string
          mood_score?: number | null
          program_code?: string
          sleep_quality?: number | null
          small_win?: string | null
          submitted_at?: string | null
          trigger_summary?: string | null
          urge_to_contact?: number | null
          user_id?: string | null
          week: number
        }
        Update: {
          created_at?: string | null
          day_number?: number
          id?: string
          mood_score?: number | null
          program_code?: string
          sleep_quality?: number | null
          small_win?: string | null
          submitted_at?: string | null
          trigger_summary?: string | null
          urge_to_contact?: number | null
          user_id?: string | null
          week?: number
        }
        Relationships: []
      }
      daily_insights: {
        Row: {
          actionable_step: string
          checkin_id: string | null
          created_at: string
          day_number: number
          encouragement: string
          gita_insight: string
          id: string
          program_code: string
          psychology_nudge: string
          user_id: string | null
          week: number
        }
        Insert: {
          actionable_step: string
          checkin_id?: string | null
          created_at?: string
          day_number: number
          encouragement: string
          gita_insight: string
          id?: string
          program_code?: string
          psychology_nudge: string
          user_id?: string | null
          week: number
        }
        Update: {
          actionable_step?: string
          checkin_id?: string | null
          created_at?: string
          day_number?: number
          encouragement?: string
          gita_insight?: string
          id?: string
          program_code?: string
          psychology_nudge?: string
          user_id?: string | null
          week?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_insights_checkin_id_fkey"
            columns: ["checkin_id"]
            isOneToOne: false
            referencedRelation: "daily_checkins"
            referencedColumns: ["id"]
          },
        ]
      }
      download_events: {
        Row: {
          access_mode: string | null
          allow_contact: boolean | null
          city: string | null
          country: string | null
          created_at: string | null
          event_type: string
          id: string
          region: string | null
          session_id: string | null
          user_email: string | null
          user_name: string | null
        }
        Insert: {
          access_mode?: string | null
          allow_contact?: boolean | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          event_type: string
          id?: string
          region?: string | null
          session_id?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Update: {
          access_mode?: string | null
          allow_contact?: boolean | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          event_type?: string
          id?: string
          region?: string | null
          session_id?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      feedback_responses: {
        Row: {
          allow_contact: boolean | null
          audio_helpfulness: number | null
          clarity_rating: number | null
          consent_to_publish: boolean | null
          created_at: string | null
          emotional_impact: string | null
          experience_rating: number | null
          id: string
          source: string | null
          testimonial: string | null
          user_email: string | null
          user_name: string | null
        }
        Insert: {
          allow_contact?: boolean | null
          audio_helpfulness?: number | null
          clarity_rating?: number | null
          consent_to_publish?: boolean | null
          created_at?: string | null
          emotional_impact?: string | null
          experience_rating?: number | null
          id?: string
          source?: string | null
          testimonial?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Update: {
          allow_contact?: boolean | null
          audio_helpfulness?: number | null
          clarity_rating?: number | null
          consent_to_publish?: boolean | null
          created_at?: string | null
          emotional_impact?: string | null
          experience_rating?: number | null
          id?: string
          source?: string | null
          testimonial?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      gita_archetypes: {
        Row: {
          childhood_drivers: Json | null
          cognitive_biases: Json | null
          created_at: string | null
          growth_plan: Json | null
          id: string
          leadership_style: string | null
          relationship_pattern: string | null
          shadows: Json | null
          strengths: Json | null
          stress_pattern: string | null
          summary: string | null
          updated_at: string | null
          verse_refs: Json | null
        }
        Insert: {
          childhood_drivers?: Json | null
          cognitive_biases?: Json | null
          created_at?: string | null
          growth_plan?: Json | null
          id: string
          leadership_style?: string | null
          relationship_pattern?: string | null
          shadows?: Json | null
          strengths?: Json | null
          stress_pattern?: string | null
          summary?: string | null
          updated_at?: string | null
          verse_refs?: Json | null
        }
        Update: {
          childhood_drivers?: Json | null
          cognitive_biases?: Json | null
          created_at?: string | null
          growth_plan?: Json | null
          id?: string
          leadership_style?: string | null
          relationship_pattern?: string | null
          shadows?: Json | null
          strengths?: Json | null
          stress_pattern?: string | null
          summary?: string | null
          updated_at?: string | null
          verse_refs?: Json | null
        }
        Relationships: []
      }
      gita_assessments: {
        Row: {
          answers: Json
          archetype: string | null
          created_at: string | null
          id: string
          routing_metadata: Json | null
          score_vector: number[] | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          answers: Json
          archetype?: string | null
          created_at?: string | null
          id?: string
          routing_metadata?: Json | null
          score_vector?: number[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          answers?: Json
          archetype?: string | null
          created_at?: string | null
          id?: string
          routing_metadata?: Json | null
          score_vector?: number[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      gita_problem_areas: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          label: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          label: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          label?: string
        }
        Relationships: []
      }
      gita_question_options: {
        Row: {
          id: string
          option_text: string
          question_id: string | null
          score_arjuna: number | null
          score_bhishma: number | null
          score_draupadi: number | null
          score_duryodhana: number | null
          score_karna: number | null
          score_krishna: number | null
          score_yudhishthira: number | null
        }
        Insert: {
          id?: string
          option_text: string
          question_id?: string | null
          score_arjuna?: number | null
          score_bhishma?: number | null
          score_draupadi?: number | null
          score_duryodhana?: number | null
          score_karna?: number | null
          score_krishna?: number | null
          score_yudhishthira?: number | null
        }
        Update: {
          id?: string
          option_text?: string
          question_id?: string | null
          score_arjuna?: number | null
          score_bhishma?: number | null
          score_draupadi?: number | null
          score_duryodhana?: number | null
          score_karna?: number | null
          score_krishna?: number | null
          score_yudhishthira?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gita_question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "gita_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      gita_questions: {
        Row: {
          created_at: string | null
          id: string
          question_text: string
          trait_key: string
          weight: number | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          question_text: string
          trait_key: string
          weight?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          question_text?: string
          trait_key?: string
          weight?: number | null
        }
        Relationships: []
      }
      program_enrollments: {
        Row: {
          current_week: number | null
          id: string
          is_active: boolean | null
          paid_upgrade: boolean | null
          pricing_tier: string | null
          program_code: string
          razorpay_payment_id: string | null
          started_at: string | null
          trial_completed: boolean | null
          trial_started_at: string | null
          user_id: string | null
        }
        Insert: {
          current_week?: number | null
          id?: string
          is_active?: boolean | null
          paid_upgrade?: boolean | null
          pricing_tier?: string | null
          program_code?: string
          razorpay_payment_id?: string | null
          started_at?: string | null
          trial_completed?: boolean | null
          trial_started_at?: string | null
          user_id?: string | null
        }
        Update: {
          current_week?: number | null
          id?: string
          is_active?: boolean | null
          paid_upgrade?: boolean | null
          pricing_tier?: string | null
          program_code?: string
          razorpay_payment_id?: string | null
          started_at?: string | null
          trial_completed?: boolean | null
          trial_started_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      reflections: {
        Row: {
          content: string | null
          created_at: string | null
          day_number: number | null
          id: string
          program_code: string
          title: string | null
          user_id: string | null
          week: number
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          day_number?: number | null
          id?: string
          program_code?: string
          title?: string | null
          user_id?: string | null
          week: number
        }
        Update: {
          content?: string | null
          created_at?: string | null
          day_number?: number | null
          id?: string
          program_code?: string
          title?: string | null
          user_id?: string | null
          week?: number
        }
        Relationships: []
      }
      user_archetypes: {
        Row: {
          archetype_id: string
          created_at: string | null
          user_id: string
        }
        Insert: {
          archetype_id: string
          created_at?: string | null
          user_id: string
        }
        Update: {
          archetype_id?: string
          created_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_growth_plans: {
        Row: {
          archetype_id: string | null
          created_at: string | null
          id: string
          plan: Json
          problem_area_id: string | null
          progress: Json | null
          user_id: string | null
        }
        Insert: {
          archetype_id?: string | null
          created_at?: string | null
          id?: string
          plan: Json
          problem_area_id?: string | null
          progress?: Json | null
          user_id?: string | null
        }
        Update: {
          archetype_id?: string | null
          created_at?: string | null
          id?: string
          plan?: Json
          problem_area_id?: string | null
          progress?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_growth_plans_archetype_id_fkey"
            columns: ["archetype_id"]
            isOneToOne: false
            referencedRelation: "gita_archetypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_growth_plans_problem_area_id_fkey"
            columns: ["problem_area_id"]
            isOneToOne: false
            referencedRelation: "gita_problem_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_problem_areas: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          problem_area_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          problem_area_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          problem_area_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_problem_areas_problem_area_id_fkey"
            columns: ["problem_area_id"]
            isOneToOne: false
            referencedRelation: "gita_problem_areas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_progress: {
        Row: {
          current_day: number
          current_week: number
          id: string
          program_code: string
          updated_at: string
          user_id: string
        }
        Insert: {
          current_day?: number
          current_week?: number
          id?: string
          program_code?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          current_day?: number
          current_week?: number
          id?: string
          program_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          chant_count: number | null
          created_at: string | null
          distraction_count: number | null
          duration: number | null
          id: string
          user_id: string | null
          verse_id: string | null
        }
        Insert: {
          chant_count?: number | null
          created_at?: string | null
          distraction_count?: number | null
          duration?: number | null
          id?: string
          user_id?: string | null
          verse_id?: string | null
        }
        Update: {
          chant_count?: number | null
          created_at?: string | null
          distraction_count?: number | null
          duration?: number | null
          id?: string
          user_id?: string | null
          verse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_sessions_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "verses"
            referencedColumns: ["id"]
          },
        ]
      }
      verses: {
        Row: {
          audio_url: string | null
          created_at: string | null
          id: string
          meaning: string | null
          original_verse: string | null
          source: string | null
          text: string
        }
        Insert: {
          audio_url?: string | null
          created_at?: string | null
          id?: string
          meaning?: string | null
          original_verse?: string | null
          source?: string | null
          text: string
        }
        Update: {
          audio_url?: string | null
          created_at?: string | null
          id?: string
          meaning?: string | null
          original_verse?: string | null
          source?: string | null
          text?: string
        }
        Relationships: []
      }
      weekly_progress: {
        Row: {
          avg_mood: number | null
          checkins_completed: number | null
          created_at: string | null
          id: string
          min_required_checkins: number | null
          program_code: string
          stage: string | null
          updated_at: string | null
          user_id: string | null
          week: number
        }
        Insert: {
          avg_mood?: number | null
          checkins_completed?: number | null
          created_at?: string | null
          id?: string
          min_required_checkins?: number | null
          program_code?: string
          stage?: string | null
          updated_at?: string | null
          user_id?: string | null
          week: number
        }
        Update: {
          avg_mood?: number | null
          checkins_completed?: number | null
          created_at?: string | null
          id?: string
          min_required_checkins?: number | null
          program_code?: string
          stage?: string | null
          updated_at?: string | null
          user_id?: string | null
          week?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_checkin_count: {
        Args: { p_user_id: string; p_week: number }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
