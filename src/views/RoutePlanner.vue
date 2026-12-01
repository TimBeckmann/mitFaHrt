<script setup lang="ts">
import RouteInputField from '@/components/RouteInputField.vue';
import { IonButton } from '@ionic/vue';
import { ref } from 'vue';

const numberOfAdditionalStops = ref<number>(0);


</script>
<template>
    <RouteInputField title="Start" />
    <IonButton @click="numberOfAdditionalStops += 1"> </IonButton>
    <RouteInputField v-for="n in numberOfAdditionalStops" :key="n" :title="`Zwischenstop Nr. ${n}`"> </RouteInputField>
    <RouteInputField title="Ziel" />
</template>
<style></style>