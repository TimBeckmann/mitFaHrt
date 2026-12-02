<script setup lang="ts">
import RouteInputField from '@/components/RouteInputField.vue';
import { IonButton } from '@ionic/vue';
import { ref } from 'vue';

interface StopParameters {
    ID : number,
    Straße: string ;
    Nr: string ;
    Ort: string ;
    PLZ: string ;
    Datum: Date ;
    Uhrzeit: string ;
}

const defaultStop: StopParameters = {
    ID : 1,
    Straße: "Straße",
    Nr: "Nr.",
    Ort: "Ort",
    PLZ: "PLZ",
    Datum: new Date(1990,7,4),
    Uhrzeit: "13:00"
};

const numberOfAdditionalStops = ref<number>(0);

const start: StopParameters = defaultStop;
const ziel: StopParameters = defaultStop;

const stops = ref(new Map<number,StopParameters>());

function addStop(): void {
    stops.value.set(numberOfAdditionalStops.value,defaultStop);
    numberOfAdditionalStops.value += 1;
}

</script>
<template>
    <RouteInputField title="Start" :parameters="start" />
    <IonButton @click="addStop()"> </IonButton>
    <RouteInputField v-for="stop,key in stops" :key="key" v-bind:parameters="stop[1]" :title="'Zwischenstop '+stop[1].ID"></RouteInputField>
    <RouteInputField title="Ziel" :parameters="ziel" />
</template>
<style></style>