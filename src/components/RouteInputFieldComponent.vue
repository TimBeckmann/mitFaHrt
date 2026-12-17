<script setup lang="ts">
import { TablesInsert } from "@/utils/database.types";
import { IonInput, IonItem, IonButton, IonTitle } from "@ionic/vue";

defineProps({
   title: {
      type: String,
      default: "Zwischenstop",
   },
});

const parameters = defineModel<TablesInsert<"stops">>({
   required: true,
});
</script>

<template>
   <div class="container">
      <IonTitle class="full-width">{{ title }}</IonTitle>

      <IonItem>
         <IonInput v-model="parameters.street"> </IonInput>
      </IonItem>
      <IonItem>
         <IonInput
            placeholder="Nr."
            v-model="parameters.street_number"
         >
         </IonInput>
      </IonItem>

      <IonItem>
         <IonInput
            placeholder="Ort"
            v-model="parameters.city"
         >
         </IonInput>
      </IonItem>
      <IonItem>
         <IonInput
            placeholder="PLZ"
            v-model="parameters.zip_code"
         >
         </IonInput>
      </IonItem>

      <IonButton class="full-width"> Show on the map </IonButton>

      <IonItem>
         <IonInput
            type="date"
            v-model="parameters.stop_date"
         >
         </IonInput>
      </IonItem>
      <IonItem>
         <IonInput
            type="time"
            v-model="parameters.stop_time"
         >
         </IonInput>
      </IonItem>
   </div>
</template>

<style scoped>
.container {
   background-color: grey;
   gap: 0.5rem;
   display: grid !important;
   grid-template-columns: 2fr 1.1fr !important;
   align-items: start;
   padding: 1rem;
}

.container > * {
   min-width: 0;
   width: 100%;
   box-sizing: border-box;
}

.full-width {
   grid-column: 1 / -1;
}

ion-title.full-width {
   margin-bottom: 1rem;
   text-align: center;
}

ion-item {
   margin-left: 0%;
}
</style>
