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
      checkout_sessions: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          metadata: Json | null
          module_id: string
          name: string
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          start_date: string
          status: string
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id: string
          metadata?: Json | null
          module_id: string
          name: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          start_date: string
          status?: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          metadata?: Json | null
          module_id?: string
          name?: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          start_date?: string
          status?: string
        }
        Relationships: []
      }
      clarity_requests: {
        Row: {
          ai_preview: string | null
          attempts: string | null
          audio_url: string | null
          clarity_hope: string | null
          created_at: string | null
          dob: string | null
          email: string
          heaviness: number | null
          id: string
          input_type: string
          name: string | null
          payment_id: string | null
          pob: string | null
          preview_insight: string | null
          situation: string | null
          status: string | null
          tob: string | null
        }
        Insert: {
          ai_preview?: string | null
          attempts?: string | null
          audio_url?: string | null
          clarity_hope?: string | null
          created_at?: string | null
          dob?: string | null
          email: string
          heaviness?: number | null
          id?: string
          input_type: string
          name?: string | null
          payment_id?: string | null
          pob?: string | null
          preview_insight?: string | null
          situation?: string | null
          status?: string | null
          tob?: string | null
        }
        Update: {
          ai_preview?: string | null
          attempts?: string | null
          audio_url?: string | null
          clarity_hope?: string | null
          created_at?: string | null
          dob?: string | null
          email?: string
          heaviness?: number | null
          id?: string
          input_type?: string
          name?: string | null
          payment_id?: string | null
          pob?: string | null
          preview_insight?: string | null
          situation?: string | null
          status?: string | null
          tob?: string | null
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
          module_id: string | null
          program_days: number | null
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
          module_id?: string | null
          program_days?: number | null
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
          module_id?: string | null
          program_days?: number | null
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
          pricing_reason: string | null
          source: string | null
          testimonial: string | null
          user_email: string | null
          user_name: string | null
          willingness_to_pay_range: string | null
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
          pricing_reason?: string | null
          source?: string | null
          testimonial?: string | null
          user_email?: string | null
          user_name?: string | null
          willingness_to_pay_range?: string | null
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
          pricing_reason?: string | null
          source?: string | null
          testimonial?: string | null
          user_email?: string | null
          user_name?: string | null
          willingness_to_pay_range?: string | null
        }
        Relationships: []
      }
      manifestation_tracker: {
        Row: {
          action_alignment: number | null
          created_at: string | null
          id: string
          insights: string | null
          sankalpa_id: string | null
          speech_alignment: number | null
          thought_alignment: number | null
          unexpected_outcomes: string | null
          updated_at: string | null
          user_id: string | null
          week_start: string
        }
        Insert: {
          action_alignment?: number | null
          created_at?: string | null
          id?: string
          insights?: string | null
          sankalpa_id?: string | null
          speech_alignment?: number | null
          thought_alignment?: number | null
          unexpected_outcomes?: string | null
          updated_at?: string | null
          user_id?: string | null
          week_start: string
        }
        Update: {
          action_alignment?: number | null
          created_at?: string | null
          id?: string
          insights?: string | null
          sankalpa_id?: string | null
          speech_alignment?: number | null
          thought_alignment?: number | null
          unexpected_outcomes?: string | null
          updated_at?: string | null
          user_id?: string | null
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "manifestation_tracker_sankalpa_id_fkey"
            columns: ["sankalpa_id"]
            isOneToOne: false
            referencedRelation: "sankalpa_boards"
            referencedColumns: ["id"]
          },
        ]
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
      sankalpa_boards: {
        Row: {
          action_karma: string | null
          ai_reflection: string | null
          created_at: string | null
          id: string
          sankalpa_text: string | null
          speech_karma: string | null
          thought_karma: string | null
          updated_at: string | null
          user_id: string
          vision_text: string | null
        }
        Insert: {
          action_karma?: string | null
          ai_reflection?: string | null
          created_at?: string | null
          id?: string
          sankalpa_text?: string | null
          speech_karma?: string | null
          thought_karma?: string | null
          updated_at?: string | null
          user_id: string
          vision_text?: string | null
        }
        Update: {
          action_karma?: string | null
          ai_reflection?: string | null
          created_at?: string | null
          id?: string
          sankalpa_text?: string | null
          speech_karma?: string | null
          thought_karma?: string | null
          updated_at?: string | null
          user_id?: string
          vision_text?: string | null
        }
        Relationships: []
      }
      sankalpa_tracking: {
        Row: {
          action_entry: string | null
          created_at: string
          date: string
          id: string
          reflection: string | null
          sankalpa_id: string
          speech_entry: string | null
          thought_entry: string | null
          updated_at: string
        }
        Insert: {
          action_entry?: string | null
          created_at?: string
          date?: string
          id?: string
          reflection?: string | null
          sankalpa_id: string
          speech_entry?: string | null
          thought_entry?: string | null
          updated_at?: string
        }
        Update: {
          action_entry?: string | null
          created_at?: string
          date?: string
          id?: string
          reflection?: string | null
          sankalpa_id?: string
          speech_entry?: string | null
          thought_entry?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sankalpa_tracking_sankalpa_id_fkey"
            columns: ["sankalpa_id"]
            isOneToOne: false
            referencedRelation: "sankalpas"
            referencedColumns: ["id"]
          },
        ]
      }
      sankalpas: {
        Row: {
          created_at: string
          duration: number
          id: string
          name: string
          sankalpa: string
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          duration: number
          id?: string
          name: string
          sankalpa: string
          start_date?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration?: number
          id?: string
          name?: string
          sankalpa?: string
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suhag_users: {
        Row: {
          created_at: string | null
          id: string
          kundli: Json
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id: string
          kundli: Json
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          kundli?: Json
          updated_at?: string | null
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
      user_consents: {
        Row: {
          accepted_at: string | null
          consent_version: string
          created_at: string | null
          full_name: string
          id: string
          ip_address: string | null
          place: string | null
          user_id: string | null
        }
        Insert: {
          accepted_at?: string | null
          consent_version: string
          created_at?: string | null
          full_name: string
          id?: string
          ip_address?: string | null
          place?: string | null
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          consent_version?: string
          created_at?: string | null
          full_name?: string
          id?: string
          ip_address?: string | null
          place?: string | null
          user_id?: string | null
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
        Relationships: []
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
        Relationships: []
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
