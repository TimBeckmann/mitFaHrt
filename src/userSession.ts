import type { Session } from "@supabase/supabase-js";
import { defineStore } from "pinia";

export const userSessionStore = defineStore("userSession", {
   state: () => ({
      session: null as Session | null,
   }),
});
