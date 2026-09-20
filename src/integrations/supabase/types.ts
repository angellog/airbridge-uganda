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
      agent_inquiries: {
        Row: {
          agent_id: string
          assigned_to: string | null
          cargo_type: string | null
          created_at: string | null
          destination: string | null
          email: string
          id: string
          message: string | null
          name: string
          origin: string | null
          phone: string
          quoted_price: number | null
          status: string | null
          user_id: string | null
          weight_kg: number | null
        }
        Insert: {
          agent_id: string
          assigned_to?: string | null
          cargo_type?: string | null
          created_at?: string | null
          destination?: string | null
          email: string
          id?: string
          message?: string | null
          name: string
          origin?: string | null
          phone: string
          quoted_price?: number | null
          status?: string | null
          user_id?: string | null
          weight_kg?: number | null
        }
        Update: {
          agent_id?: string
          assigned_to?: string | null
          cargo_type?: string | null
          created_at?: string | null
          destination?: string | null
          email?: string
          id?: string
          message?: string | null
          name?: string
          origin?: string | null
          phone?: string
          quoted_price?: number | null
          status?: string | null
          user_id?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_inquiries_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "clearing_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_reviews: {
        Row: {
          agent_id: string
          comment: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          agent_id: string
          comment: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          agent_id?: string
          comment?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_reviews_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "clearing_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_votes: {
        Row: {
          agent_id: string
          created_at: string
          id: string
          user_id: string
          vote_type: number
        }
        Insert: {
          agent_id: string
          created_at?: string
          id?: string
          user_id: string
          vote_type: number
        }
        Update: {
          agent_id?: string
          created_at?: string
          id?: string
          user_id?: string
          vote_type?: number
        }
        Relationships: [
          {
            foreignKeyName: "agent_votes_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "clearing_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_consultant_leads: {
        Row: {
          assigned_to: string | null
          cargo_type: string | null
          conversation_summary: string | null
          created_at: string | null
          email: string | null
          id: string
          name: string
          phone: string
          quoted_price: number | null
          route: string | null
          status: string | null
          updated_at: string | null
          urgency: string | null
        }
        Insert: {
          assigned_to?: string | null
          cargo_type?: string | null
          conversation_summary?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name: string
          phone: string
          quoted_price?: number | null
          route?: string | null
          status?: string | null
          updated_at?: string | null
          urgency?: string | null
        }
        Update: {
          assigned_to?: string | null
          cargo_type?: string | null
          conversation_summary?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string
          phone?: string
          quoted_price?: number | null
          route?: string | null
          status?: string | null
          updated_at?: string | null
          urgency?: string | null
        }
        Relationships: []
      }
      clearing_agents: {
        Row: {
          airbridge_partner: boolean | null
          bio: string | null
          company_name: string
          company_profile: string | null
          created_at: string
          downvotes: number
          email: string
          featured_until: string | null
          id: string
          is_featured: boolean | null
          is_verified: boolean
          location: string
          name: string
          operating_hours: string | null
          phone: string
          pricing_info: string | null
          profile_views: number | null
          rating: number | null
          services_description: string | null
          slug: string | null
          specialties: Json
          updated_at: string
          upvotes: number
          ura_license_number: string
          user_id: string | null
          website: string | null
          whatsapp: string | null
          years_experience: number
        }
        Insert: {
          airbridge_partner?: boolean | null
          bio?: string | null
          company_name: string
          company_profile?: string | null
          created_at?: string
          downvotes?: number
          email: string
          featured_until?: string | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean
          location: string
          name: string
          operating_hours?: string | null
          phone: string
          pricing_info?: string | null
          profile_views?: number | null
          rating?: number | null
          services_description?: string | null
          slug?: string | null
          specialties?: Json
          updated_at?: string
          upvotes?: number
          ura_license_number: string
          user_id?: string | null
          website?: string | null
          whatsapp?: string | null
          years_experience: number
        }
        Update: {
          airbridge_partner?: boolean | null
          bio?: string | null
          company_name?: string
          company_profile?: string | null
          created_at?: string
          downvotes?: number
          email?: string
          featured_until?: string | null
          id?: string
          is_featured?: boolean | null
          is_verified?: boolean
          location?: string
          name?: string
          operating_hours?: string | null
          phone?: string
          pricing_info?: string | null
          profile_views?: number | null
          rating?: number | null
          services_description?: string | null
          slug?: string | null
          specialties?: Json
          updated_at?: string
          upvotes?: number
          ura_license_number?: string
          user_id?: string | null
          website?: string | null
          whatsapp?: string | null
          years_experience?: number
        }
        Relationships: []
      }
      package_offers: {
        Row: {
          assigned_to: string | null
          created_at: string | null
          email: string
          flight_date: string
          flight_number: string
          id: string
          name: string
          packages: Json
          phone: string
          sold_price: number | null
          status: string | null
          total_packages: number
          total_price: number
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string | null
          email: string
          flight_date: string
          flight_number: string
          id?: string
          name: string
          packages: Json
          phone: string
          sold_price?: number | null
          status?: string | null
          total_packages: number
          total_price: number
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          created_at?: string | null
          email?: string
          flight_date?: string
          flight_number?: string
          id?: string
          name?: string
          packages?: Json
          phone?: string
          sold_price?: number | null
          status?: string | null
          total_packages?: number
          total_price?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      profile_claims: {
        Row: {
          agent_id: string
          claim_proof: string | null
          claimed_by: string
          created_at: string | null
          id: string
          status: string | null
        }
        Insert: {
          agent_id: string
          claim_proof?: string | null
          claimed_by: string
          created_at?: string | null
          id?: string
          status?: string | null
        }
        Update: {
          agent_id?: string
          claim_proof?: string | null
          claimed_by?: string
          created_at?: string | null
          id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_claims_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "clearing_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_requests: {
        Row: {
          assigned_to: string | null
          cargo_type: string | null
          created_at: string | null
          currency: string
          destination: string | null
          email: string
          final_price: number | null
          id: string
          message: string | null
          name: string
          origin: string | null
          phone: string | null
          quoted_price: number | null
          service_type: string | null
          status: string | null
          weight_kg: number | null
        }
        Insert: {
          assigned_to?: string | null
          cargo_type?: string | null
          created_at?: string | null
          currency?: string
          destination?: string | null
          email: string
          final_price?: number | null
          id?: string
          message?: string | null
          name: string
          origin?: string | null
          phone?: string | null
          quoted_price?: number | null
          service_type?: string | null
          status?: string | null
          weight_kg?: number | null
        }
        Update: {
          assigned_to?: string | null
          cargo_type?: string | null
          created_at?: string | null
          currency?: string
          destination?: string | null
          email?: string
          final_price?: number | null
          id?: string
          message?: string | null
          name?: string
          origin?: string | null
          phone?: string | null
          quoted_price?: number | null
          service_type?: string | null
          status?: string | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      lead_notes: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          lead_id: string
          lead_type: string
          note: string
        }
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          lead_id: string
          lead_type: string
          note: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          lead_id?: string
          lead_type?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "auth.users"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_status_history: {
        Row: {
          changed_by: string | null
          created_at: string
          id: string
          lead_id: string
          lead_type: string
          new_status: string
          old_status: string | null
        }
        Insert: {
          changed_by?: string | null
          created_at?: string
          id?: string
          lead_id: string
          lead_type: string
          new_status: string
          old_status?: string | null
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          id?: string
          lead_id?: string
          lead_type?: string
          new_status?: string
          old_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "auth.users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_profile_views: {
        Args: { agent_slug: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
