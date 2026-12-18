<script setup lang="ts">
import CarpoolCardComponent from "@/components/CarpoolCardComponent.vue";
import { getCarpoolStore } from "@/stores/carpoolStore";
import { createNewCarpool } from "@/utils/carpool";
import {
   IonButton,
   IonButtons,
   IonContent,
   IonHeader,
   IonPage,
   IonSearchbar,
   IonIcon,
   IonModal,
   IonToolbar,
   IonItem,
   IonInput,
   IonFab,
   IonFabButton,
} from "@ionic/vue";
import { add } from "ionicons/icons";
import { computed, onMounted, onUnmounted, ref } from "vue";

const modal = ref();
const search = ref("");
const input = ref();
const newCarpoolName = ref("");
const carpoolStore = getCarpoolStore();

onMounted(async () => {
   await carpoolStore.getCarpools();
   carpoolStore.subscribeToCarpools();
});

onUnmounted(() => {
   carpoolStore.unsubscribeFromCarpool();
});

const cancel = () => modal.value.$el.dismiss(null, "cancel");

const confirm = () => {
   const name: string = input.value.$el.value;
   if (name.length <= 5) {
      requestAnimationFrame(() => {
         input.value.$el.setFocus();
      });
      return;
   }
   modal.value.$el.dismiss(name, "confirm");
   createNewCarpool(newCarpoolName.value).catch((error) => {
      console.error(error);
   });
};

const filterdCarpools = computed(() => {
   const query = search.value.toLowerCase();
   return carpoolStore.carpools.filter((carpool) => carpool.name.toLowerCase().includes(query));
});
</script>

<template>
   <IonPage>
      <IonHeader class="carpool-header">
         <IonSearchbar v-model="search"></IonSearchbar>
      </IonHeader>
      <IonContent>
         <IonFab
            slot="fixed"
            vertical="bottom"
            horizontal="end"
         >
            <IonFabButton id="open-modal">
               <IonIcon :icon="add"></IonIcon>
            </IonFabButton>
         </IonFab>

         <IonModal
            ref="modal"
            trigger="open-modal"
         >
            <IonHeader>
               <IonToolbar>
                  <IonButtons slot="start">
                     <IonButton @click="cancel">Cancel</IonButton>
                  </IonButtons>

                  <IonButtons slot="end">
                     <IonButton @click="confirm">Confirm</IonButton>
                  </IonButtons>
               </IonToolbar>
            </IonHeader>
            <IonContent class="ion-padding">
               <IonItem>
                  <IonInput
                     label="Enter the carpool name"
                     label-placement="stacked"
                     v-model="newCarpoolName"
                     ref="input"
                     type="text"
                     placeholder="New Carpool Name"
                     (key.enter)="confirm"
                  ></IonInput>
               </IonItem>
            </IonContent>
         </IonModal>

         <CarpoolCardComponent
            v-for="(carpool, key) in filterdCarpools"
            :key="key"
            :carpool="carpool"
         >
         </CarpoolCardComponent>
      </IonContent>
   </IonPage>
</template>

<style>
.carpool-header {
   display: grid;
   padding: 0.5rem;
   background-color: #2f2f2f;
}
</style>
