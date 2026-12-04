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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      Carpool: {
        Row: {
          created_at: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      Carpool_Member: {
        Row: {
          carpool_id: number
          created_at: string
          id: number
          member_id: string
        }
        ComputedFields: never
        Insert: {
          carpool_id: number
          created_at?: string
          id?: number
          member_id: string
        }
        Update: {
          carpool_id?: number
          created_at?: string
          id?: number
          member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "Carpool_Member_carpool_id_fkey"
            columns: ["carpool_id"]
            isOneToOne: false
            referencedRelation: "Carpool"
            referencedColumns: ["id"]
          },
        ]
      }
      Member_In_Trip: {
        Row: {
          created_at: string
          id: number
          member_id: string
          trip_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          member_id: string
          trip_id: number
        }
        Update: {
          created_at?: string
          id?: number
          member_id?: string
          trip_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "Member_In_Trip_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "Trip"
            referencedColumns: ["id"]
          },
        ]
      }
      Rating_For_User: {
        Row: {
          created_at: string
          id: number
          rated_user_id: string
          rating_id: number
          rating_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          rated_user_id: string
          rating_id: number
          rating_user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          rated_user_id?: string
          rating_id?: number
          rating_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "Rating_For_User_rating_id_fkey"
            columns: ["rating_id"]
            isOneToOne: false
            referencedRelation: "Ratings"
            referencedColumns: ["id"]
          },
        ]
      }
      Ratings: {
        Row: {
          id: number
          is_good: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          is_good: boolean
          name: string
        }
        Update: {
          id?: number
          is_good?: boolean
          name?: string
        }
        Relationships: []
      }
      Stop: {
        Row: {
          city: string
          created_at: string
          id: number
          stop_date: string
          stop_time: string
          street: string
          street_number: string
          trip_id: number
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          id?: number
          stop_date: string
          stop_time: string
          street: string
          street_number: string
          trip_id: number
          zip_code: string
        }
        Update: {
          city?: string
          created_at?: string
          id?: number
          stop_date?: string
          stop_time?: string
          street?: string
          street_number?: string
          trip_id?: number
          zip_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "Stop_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "Trip"
            referencedColumns: ["id"]
          },
        ]
      }
      Trip: {
        Row: {
          arrival: string
          carpool_id: number
          created_at: string
          departure: string
          destination: string
          driver_id: string
          id: number
          name: string
          trip_date: string
        }
        ComputedFields: never
        Insert: {
          arrival: string
          carpool_id: number
          created_at?: string
          departure: string
          destination: string
          driver_id: string
          id?: number
          name: string
          trip_date: string
        }
        Update: {
          arrival?: string
          carpool_id?: number
          created_at?: string
          departure?: string
          destination?: string
          driver_id?: string
          id?: number
          name?: string
          trip_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "Trip_carpool_id_fkey"
            columns: ["carpool_id"]
            isOneToOne: false
            referencedRelation: "Carpool"
            referencedColumns: ["id"]
          },
        ]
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
