<script setup lang="ts">
import { Tables } from "@/utils/database.types";
import { IonContent, IonPage } from "@ionic/vue";
import { PropType } from "vue";

const props = defineProps({
   carpool: {
      type: Object as PropType<Tables<"profiles">>,
      required: true,
   },
});
</script>

<template>
   <IonPage>
      <IonContent> </IonContent>
   </IonPage>
</template>

<style></style>
