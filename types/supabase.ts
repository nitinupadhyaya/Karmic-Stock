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
      reflection_sessions: {
        Row: {
          audio_url: string | null
          completed: boolean | null
          created_at: string | null
          duration_seconds: number | null
          emotional_state: string | null
          followup_method: string | null
          followup_opt_in: boolean | null
          id: string
          reflection: Json | null
          session_type: string | null
          status: string | null
          title: string | null
          transcript: string | null
          updated_at: string | null
          user_id: string | null
          user_intention: string | null
        }
        Insert: {
          audio_url?: string | null
          completed?: boolean | null
          created_at?: string | null
          duration_seconds?: number | null
          emotional_state?: string | null
          followup_method?: string | null
          followup_opt_in?: boolean | null
          id?: string
          reflection?: Json | null
          session_type?: string | null
          status?: string | null
          title?: string | null
          transcript?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_intention?: string | null
        }
        Update: {
          audio_url?: string | null
          completed?: boolean | null
          created_at?: string | null
          duration_seconds?: number | null
          emotional_state?: string | null
          followup_method?: string | null
          followup_opt_in?: boolean | null
          id?: string
          reflection?: Json | null
          session_type?: string | null
          status?: string | null
          title?: string | null
          transcript?: string | null
          updated_at?: string | null
          user_id?: string | null
          user_intention?: string | null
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
