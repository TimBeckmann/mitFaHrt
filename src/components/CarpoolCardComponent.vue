<script setup lang="ts">
import { TablesInsert } from "@/utils/database.types";
import { IonActionSheet, IonFabButton, IonIcon, IonLabel } from "@ionic/vue";
import { PropType, ref } from "vue";
import { cog } from "ionicons/icons";

const isOpen = ref(false);

const props = defineProps({
   carpool: {
      type: Object as PropType<TablesInsert<"carpools">>,
      required: true,
   },
});

function something(): void {
   console.log(props.carpool.name);
}

const actionSheetButtons = [
   {
      text: "Delete",
      role: "destructive",
      data: {
         action: "delete",
      },
   },
   {
      text: "Share",
      data: {
         action: "share",
      },
   },
   {
      text: "Cancel",
      role: "cancel",
      data: {
         action: "cancel",
      },
   },
];

const setOpen = (state: boolean) => {
   isOpen.value = state;
};
</script>

<template>
   <div id="carpool-card">
      <IonLabel
         @click="something"
         id="carpool-name"
      >
         {{ carpool.name }}</IonLabel
      >
      <IonFabButton
         id="settings-button"
         size="small"
         @click="setOpen(true)"
      >
         <IonIcon :icon="cog"></IonIcon>
      </IonFabButton>
      <IonActionSheet
         :is-open="isOpen"
         header="Actions"
         :buttons="actionSheetButtons"
         @didDismiss="setOpen(false)"
      >
      </IonActionSheet>
   </div>
</template>
<style>
#carpool-card {
   padding: 1rem;
   background-color: #2f2f2f;
   width: 100%;

   display: flex;
   justify-content: space-between;
   align-items: center;
}

#carpool-name {
   width: 70%;
   height: 100%;
}
</style>
