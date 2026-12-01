<script setup lang="ts">
import { IonInput, IonItem, IonButton, IonTitle } from '@ionic/vue';

defineProps({
    title: {
        type: String,
        default: 'Zwischenstop'
    }
})

</script>

<template>
    <div class="container">

        <IonTitle class="full-width">{{ title }}</IonTitle>


        <IonItem>
            <IonInput placeholder="Straße"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput placeholder="Nr."> </IonInput>
        </IonItem>

        <IonItem>
            <IonInput placeholder="Ort"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput placeholder="PLZ" type="number"> </IonInput>
        </IonItem>

        <IonButton class="full-width"> Show on the map </IonButton>

        <IonItem>
            <IonInput placeholder="Datum" type="date"> </IonInput>
        </IonItem>
        <IonItem>
            <IonInput type="time"></IonInput>
        </IonItem>

    </div>
</template>

<style scoped>
.container {
    background-color: grey;
    gap: 0.5rem;
    display: grid !important;
    grid-template-columns: 2fr 1fr !important;
    align-items: start;
}

.container>* {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
}

.full-width {
    grid-column: 1 / -1;
}

ion-title.full-width{
    margin-bottom: 1rem ;
    text-align: center;
}
</style>