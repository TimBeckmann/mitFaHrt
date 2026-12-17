<script setup lang="ts">
import RouteInputField from "@/components/RouteInputFieldComponent.vue";
import { TablesInsert } from "@/utils/database.types";
import { IonButton, IonContent, IonIcon, IonPage } from "@ionic/vue";
import { addOutline } from "ionicons/icons";
import { ref } from "vue";

const createDefaultStop = (): TablesInsert<"stops"> => ({
   trip_id: "1",
   street: "Straße",
   street_number: "Nr.",
   city: "Ort",
   zip_code: "PLZ",
   stop_date: "2026-10-02",
   stop_time: "13:00",
   created_at: "2026-10-02",
   placement: "intermediate_stop",
});

const start = ref<TablesInsert<"stops">>(createDefaultStop());
const ziel = ref<TablesInsert<"stops">>(createDefaultStop());
const stops = ref<TablesInsert<"stops">[]>([]);

function addStop(): void {
   stops.value.push(createDefaultStop());
}
</script>
<template>
   <IonPage>
      <IonContent>
         <RouteInputField
            title="Start"
            v-model="start"
         />
         <div class="add-stop-container">
            <IonButton @click="addStop">
               <IonIcon
                  slot="start"
                  :icon="addOutline"
               />
               Zwischenstop hinzufügen
            </IonButton>
         </div>
         <RouteInputField
            v-for="(stop, key) in stops"
            :key="key"
            v-model="stops[key]"
            :title="'Zwischenstop ' + (key + 1)"
         >
         </RouteInputField>
         <RouteInputField
            title="Ziel"
            v-model="ziel"
         />
      </IonContent>
   </IonPage>
</template>
<style>
.add-stop-container {
   display: flex;
   justify-content: center;
   width: 100%;
}
</style>
