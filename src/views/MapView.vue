<script setup lang="ts">
import { IonContent, IonPage, onIonViewDidEnter } from "@ionic/vue";
import L from "leaflet";
import { onBeforeUnmount, onMounted } from "vue";
let map: L.Map | null = null;

onMounted(() => {
   map = L.map("map").setView([51.505, -0.09], 13);
   L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
   }).addTo(map);
   setTimeout(() => map?.invalidateSize(), 100);
});

onIonViewDidEnter(() => {
   map?.invalidateSize();
});

onBeforeUnmount(() => {
   map?.remove();
});
</script>
<template>
   <IonPage>
      <IonContent :fullscreen="true">
         <div id="map"></div>
      </IonContent>
   </IonPage>
</template>

<style>
#map {
   width: 100%;
   height: 100%;
}
</style>
