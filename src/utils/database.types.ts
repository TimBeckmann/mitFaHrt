export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
   // Allows to automatically instantiate createClient with right options
   // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
   __InternalSupabase: {
      PostgrestVersion: "14.18";
   };
   public: {
      Tables: {
         addresses: {
            Row: {
               city: string;
               created_at: string | null;
               id: string;
               owner_id: string;
               street: string;
               street_number: string;
               zip_code: string;
            };
            ComputedFields: never;
            Insert: {
               city: string;
               created_at?: string | null;
               id?: string;
               owner_id: string;
               street: string;
               street_number: string;
               zip_code: string;
            };
            Update: {
               city?: string;
               created_at?: string | null;
               id?: string;
               owner_id?: string;
               street?: string;
               street_number?: string;
               zip_code?: string;
            };
            Relationships: [
               {
                  foreignKeyName: "adresses_owner_id_fkey";
                  columns: ["owner_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
            ];
         };
         carpool_member: {
            Row: {
               carpool_id: string;
               created_at: string | null;
               id: string;
               member_id: string;
               role: Database["public"]["Enums"]["carpool_roles"] | null;
            };
            ComputedFields: never;
            Insert: {
               carpool_id: string;
               created_at?: string | null;
               id?: string;
               member_id: string;
               role?: Database["public"]["Enums"]["carpool_roles"] | null;
            };
            Update: {
               carpool_id?: string;
               created_at?: string | null;
               id?: string;
               member_id?: string;
               role?: Database["public"]["Enums"]["carpool_roles"] | null;
            };
            Relationships: [
               {
                  foreignKeyName: "carpool_member_carpool_id_fkey";
                  columns: ["carpool_id"];
                  isOneToOne: false;
                  referencedRelation: "carpools";
                  referencedColumns: ["id"];
               },
               {
                  foreignKeyName: "carpool_member_member_id_fkey";
                  columns: ["member_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
            ];
         };
         carpools: {
            Row: {
               created_at: string | null;
               id: string;
               name: string;
            };
            ComputedFields: never;
            Insert: {
               created_at?: string | null;
               id?: string;
               name: string;
            };
            Update: {
               created_at?: string | null;
               id?: string;
               name?: string;
            };
            Relationships: [];
         };
         member_in_trip: {
            Row: {
               created_at: string | null;
               id: string;
               member_id: string;
               trip_id: string;
            };
            ComputedFields: never;
            Insert: {
               created_at?: string | null;
               id?: string;
               member_id: string;
               trip_id: string;
            };
            Update: {
               created_at?: string | null;
               id?: string;
               member_id?: string;
               trip_id?: string;
            };
            Relationships: [
               {
                  foreignKeyName: "member_in_trip_member_id_fkey";
                  columns: ["member_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
               {
                  foreignKeyName: "member_in_trip_trip_id_fkey";
                  columns: ["trip_id"];
                  isOneToOne: false;
                  referencedRelation: "trips";
                  referencedColumns: ["id"];
               },
            ];
         };
         profiles: {
            Row: {
               created_at: string | null;
               display_name: string | null;
               id: string;
            };
            ComputedFields: never;
            Insert: {
               created_at?: string | null;
               display_name?: string | null;
               id: string;
            };
            Update: {
               created_at?: string | null;
               display_name?: string | null;
               id?: string;
            };
            Relationships: [];
         };
         ratings: {
            Row: {
               created_at: string | null;
               id: string;
               is_good: boolean;
               name: string;
            };
            ComputedFields: never;
            Insert: {
               created_at?: string | null;
               id?: string;
               is_good: boolean;
               name: string;
            };
            Update: {
               created_at?: string | null;
               id?: string;
               is_good?: boolean;
               name?: string;
            };
            Relationships: [];
         };
         ratings_for_profile: {
            Row: {
               created_at: string | null;
               id: string;
               rated_profile_id: string;
               rating_id: string;
               rating_profile_id: string;
            };
            ComputedFields: never;
            Insert: {
               created_at?: string | null;
               id?: string;
               rated_profile_id: string;
               rating_id: string;
               rating_profile_id: string;
            };
            Update: {
               created_at?: string | null;
               id?: string;
               rated_profile_id?: string;
               rating_id?: string;
               rating_profile_id?: string;
            };
            Relationships: [
               {
                  foreignKeyName: "ratings_for_profile_rated_profile_id_fkey";
                  columns: ["rated_profile_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
               {
                  foreignKeyName: "ratings_for_profile_rating_id_fkey";
                  columns: ["rating_id"];
                  isOneToOne: false;
                  referencedRelation: "ratings";
                  referencedColumns: ["id"];
               },
               {
                  foreignKeyName: "ratings_for_profile_rating_profile_id_fkey";
                  columns: ["rating_profile_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
            ];
         };
         stops: {
            Row: {
               city: string;
               created_at: string | null;
               geometric_location: unknown;
               id: string;
               pin_location: unknown;
               placement: Database["public"]["Enums"]["stop_placement"];
               stop_date: string;
               stop_time: string;
               street: string;
               street_number: string;
               trip_id: string;
               zip_code: string;
            };
            ComputedFields: never;
            Insert: {
               city: string;
               created_at?: string | null;
               geometric_location?: unknown;
               id?: string;
               pin_location?: unknown;
               placement: Database["public"]["Enums"]["stop_placement"];
               stop_date: string;
               stop_time: string;
               street: string;
               street_number: string;
               trip_id: string;
               zip_code: string;
            };
            Update: {
               city?: string;
               created_at?: string | null;
               geometric_location?: unknown;
               id?: string;
               pin_location?: unknown;
               placement?: Database["public"]["Enums"]["stop_placement"];
               stop_date?: string;
               stop_time?: string;
               street?: string;
               street_number?: string;
               trip_id?: string;
               zip_code?: string;
            };
            Relationships: [
               {
                  foreignKeyName: "stops_trip_id_fkey";
                  columns: ["trip_id"];
                  isOneToOne: false;
                  referencedRelation: "trips";
                  referencedColumns: ["id"];
               },
            ];
         };
         trips: {
            Row: {
               arrival: string;
               carpool_id: string;
               created_at: string | null;
               departure: string;
               driver_id: string;
               id: string;
               name: string;
               trip_date: string;
            };
            ComputedFields: never;
            Insert: {
               arrival: string;
               carpool_id: string;
               created_at?: string | null;
               departure: string;
               driver_id: string;
               id?: string;
               name: string;
               trip_date: string;
            };
            Update: {
               arrival?: string;
               carpool_id?: string;
               created_at?: string | null;
               departure?: string;
               driver_id?: string;
               id?: string;
               name?: string;
               trip_date?: string;
            };
            Relationships: [
               {
                  foreignKeyName: "trips_carpool_id_fkey";
                  columns: ["carpool_id"];
                  isOneToOne: false;
                  referencedRelation: "carpools";
                  referencedColumns: ["id"];
               },
               {
                  foreignKeyName: "trips_driver_id_fkey";
                  columns: ["driver_id"];
                  isOneToOne: false;
                  referencedRelation: "profiles";
                  referencedColumns: ["id"];
               },
            ];
         };
      };
      Views: {
         [_ in never]: never;
      };
      Functions: {
         [_ in never]: never;
      };
      Enums: {
         carpool_roles: "owner" | "admin" | "member" | "invitee";
         stop_placement: "start" | "intermediate_stop" | "destination";
      };
      CompositeTypes: {
         [_ in never]: never;
      };
   };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
   DefaultSchemaTableNameOrOptions extends
      | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
      | { schema: keyof DatabaseWithoutInternals },
   TableName extends (DefaultSchemaTableNameOrOptions extends {
      schema: keyof DatabaseWithoutInternals;
   }
      ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
           DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
      : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
   schema: keyof DatabaseWithoutInternals;
}
   ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
        Row: infer R;
     }
      ? R
      : never
   : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
          DefaultSchema["Views"])
     ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
          Row: infer R;
       }
        ? R
        : never
     : never;

export type TablesInsert<
   DefaultSchemaTableNameOrOptions extends
      keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
   TableName extends (DefaultSchemaTableNameOrOptions extends {
      schema: keyof DatabaseWithoutInternals;
   }
      ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
      : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
   schema: keyof DatabaseWithoutInternals;
}
   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Insert: infer I;
     }
      ? I
      : never
   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
     ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
          Insert: infer I;
       }
        ? I
        : never
     : never;

export type TablesUpdate<
   DefaultSchemaTableNameOrOptions extends
      keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
   TableName extends (DefaultSchemaTableNameOrOptions extends {
      schema: keyof DatabaseWithoutInternals;
   }
      ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
      : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
   schema: keyof DatabaseWithoutInternals;
}
   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Update: infer U;
     }
      ? U
      : never
   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
     ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
          Update: infer U;
       }
        ? U
        : never
     : never;

export type Enums<
   DefaultSchemaEnumNameOrOptions extends
      keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
   EnumName extends (DefaultSchemaEnumNameOrOptions extends {
      schema: keyof DatabaseWithoutInternals;
   }
      ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
      : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
   schema: keyof DatabaseWithoutInternals;
}
   ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
   : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
     ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
     : never;

export type CompositeTypes<
   PublicCompositeTypeNameOrOptions extends
      keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
   CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
      schema: keyof DatabaseWithoutInternals;
   }
      ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
      : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
   schema: keyof DatabaseWithoutInternals;
}
   ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
   : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
     ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
     : never;

export const Constants = {
   public: {
      Enums: {
         carpool_roles: ["owner", "admin", "member", "invitee"],
         stop_placement: ["start", "intermediate_stop", "destination"],
      },
   },
} as const;
