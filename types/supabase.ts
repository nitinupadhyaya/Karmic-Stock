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
      bhaktiverses: {
        Row: {
          audio_url: string | null
          chapter: string | null
          created_at: string | null
          id: string
          interpretation: string | null
          source: string | null
          tags: string[] | null
          trait: string | null
          translation: string | null
          verse_number: string | null
          verse_text: string
        }
        Insert: {
          audio_url?: string | null
          chapter?: string | null
          created_at?: string | null
          id?: string
          interpretation?: string | null
          source?: string | null
          tags?: string[] | null
          trait?: string | null
          translation?: string | null
          verse_number?: string | null
          verse_text: string
        }
        Update: {
          audio_url?: string | null
          chapter?: string | null
          created_at?: string | null
          id?: string
          interpretation?: string | null
          source?: string | null
          tags?: string[] | null
          trait?: string | null
          translation?: string | null
          verse_number?: string | null
          verse_text?: string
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
      daily_entries: {
        Row: {
          created_at: string | null
          credits: number | null
          debits: number | null
          entry_time: string
          habit_id: string | null
          id: string
          log_date: string
          mood: string | null
          note: string | null
          reflected: boolean | null
          user_habit_id: string | null
          user_id: string
          verse_id: string | null
        }
        Insert: {
          created_at?: string | null
          credits?: number | null
          debits?: number | null
          entry_time?: string
          habit_id?: string | null
          id?: string
          log_date?: string
          mood?: string | null
          note?: string | null
          reflected?: boolean | null
          user_habit_id?: string | null
          user_id: string
          verse_id?: string | null
        }
        Update: {
          created_at?: string | null
          credits?: number | null
          debits?: number | null
          entry_time?: string
          habit_id?: string | null
          id?: string
          log_date?: string
          mood?: string | null
          note?: string | null
          reflected?: boolean | null
          user_habit_id?: string | null
          user_id?: string
          verse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_entries_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_entries_user_habit_id_fkey"
            columns: ["user_habit_id"]
            isOneToOne: false
            referencedRelation: "user_habits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_entries_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "verses"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          name: string
          stage: number
          type: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          stage: number
          type: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          stage?: number
          type?: string
        }
        Relationships: []
      }
      user_habits: {
        Row: {
          created_at: string | null
          end_date: string | null
          habit_id: string | null
          id: string
          is_active: boolean | null
          shares_allocated: number | null
          stage: number
          start_date: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          end_date?: string | null
          habit_id?: string | null
          id?: string
          is_active?: boolean | null
          shares_allocated?: number | null
          stage: number
          start_date?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          end_date?: string | null
          habit_id?: string | null
          id?: string
          is_active?: boolean | null
          shares_allocated?: number | null
          stage?: number
          start_date?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_habits_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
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
      user_stocks: {
        Row: {
          awarded_at: string | null
          id: string
          quantity: number
          stock_value: number
          user_habit_id: string | null
          user_id: string
        }
        Insert: {
          awarded_at?: string | null
          id?: string
          quantity?: number
          stock_value: number
          user_habit_id?: string | null
          user_id: string
        }
        Update: {
          awarded_at?: string | null
          id?: string
          quantity?: number
          stock_value?: number
          user_habit_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_stocks_user_habit_id_fkey"
            columns: ["user_habit_id"]
            isOneToOne: true
            referencedRelation: "user_habits"
            referencedColumns: ["id"]
          },
        ]
      }
      user_traits: {
        Row: {
          chant_count: number | null
          distraction_count: number | null
          id: string
          last_active: string | null
          last_verse_id: string | null
          progress_score: number | null
          trait: string
          user_id: string | null
        }
        Insert: {
          chant_count?: number | null
          distraction_count?: number | null
          id?: string
          last_active?: string | null
          last_verse_id?: string | null
          progress_score?: number | null
          trait: string
          user_id?: string | null
        }
        Update: {
          chant_count?: number | null
          distraction_count?: number | null
          id?: string
          last_active?: string | null
          last_verse_id?: string | null
          progress_score?: number | null
          trait?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_traits_last_verse_id_fkey"
            columns: ["last_verse_id"]
            isOneToOne: false
            referencedRelation: "bhaktiverses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_verse_activity: {
        Row: {
          action: string
          created_at: string | null
          id: string
          user_id: string | null
          verse_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          user_id?: string | null
          verse_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          user_id?: string | null
          verse_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_verse_activity_verse_id_fkey"
            columns: ["verse_id"]
            isOneToOne: false
            referencedRelation: "bhaktiverses"
            referencedColumns: ["id"]
          },
        ]
      }
      verses: {
        Row: {
          created_at: string | null
          id: string
          meaning: string | null
          original_verse: string | null
          source: string | null
          text: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          meaning?: string | null
          original_verse?: string | null
          source?: string | null
          text: string
        }
        Update: {
          created_at?: string | null
          id?: string
          meaning?: string | null
          original_verse?: string | null
          source?: string | null
          text?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
