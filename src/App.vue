<template>
   <ion-app>
      <ion-router-outlet />
   </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from "@ionic/vue";
import { userSessionStore } from "./userSession";
import { supabase } from "./utils/supabase";

const userSession = userSessionStore();

supabase.auth.onAuthStateChange((event, session) => {
   userSession.session = session;
});
</script>
