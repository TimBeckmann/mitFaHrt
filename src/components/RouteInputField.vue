<script setup lang="ts">
import { IonInput, IonItem, IonButton, IonTitle } from '@ionic/vue';
import { PropType } from 'vue'


defineProps({
    title: {
        type: String,
        default: 'Zwischenstop'
    },
    parameters: {
        type: Object as PropType<StopParameters>,
        required: true
    },
})

interface StopParameters {
    Straße: string;
    Nr: string;
    Ort: string;
    PLZ: string;
    Datum: Date;
    Uhrzeit: string;
}

</script>

<template>
    <div class="container">

        <IonTitle class="full-width">{{ title }}</IonTitle>

        <IonItem>
            <IonInput :v-model="parameters.Straße" :model-value="parameters.Straße"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput placeholder="Nr." :v-model="parameters.Nr" :model-value="parameters.Nr"> </IonInput>
        </IonItem>

        <IonItem>
            <IonInput placeholder="Ort" :v-model="parameters.Ort" :model-value="parameters.Ort"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput placeholder="PLZ" :v-model="parameters.PLZ" :model-value="parameters.PLZ"> </IonInput>
        </IonItem>

        <IonButton class="full-width"> Show on the map </IonButton>

        <IonItem>
            <IonInput type="date" :v-model="parameters.Datum"
                :model-value="parameters.Datum.toLocaleDateString('en-CA')"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput type="time" class="time" :v-model="parameters.Uhrzeit" :model-value="parameters.Uhrzeit">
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

.container>* {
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