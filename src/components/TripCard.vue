<script setup lang="ts">
import { IonAccordion, IonAccordionGroup, IonItem, IonLabel, IonList } from '@ionic/vue';
import { ref } from 'vue';
import { Tables } from '@/utils/database.types';

const trips = ref<Tables<'Trip'>[]>([]);

const defaultTrip: Tables<'Trip'> = {
    id: 1,
    driver_id: "1",
    name: "Fahrt zur FH",
    trip_date: "2026-09-12",
    departure: "12:00",
    arrival: "13:00",
    destination: "Die FH",
    created_at: "2026-09-12",
    carpool_id : 1
}

trips.value.push(defaultTrip);
trips.value.push(defaultTrip);
</script>

<template>
    <IonAccordionGroup>
        <IonAccordion v-for="(trip) in trips" :key="trip.id">
            <IonItem slot="header">
                <IonLabel>
                    <h1>{{ trip.name }}</h1> {{ trip.trip_date }}
                </IonLabel>
            </IonItem>
            <div slot="content" class="trip-data">
                <IonList>
                    <IonItem>
                        <IonLabel>Abfahrt</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>{{ trip.departure }} Uhr</IonLabel>
                    </IonItem>

                    <IonItem>
                        <IonLabel>Ankunft</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>{{ trip.arrival }} Uhr</IonLabel>
                    </IonItem>

                    <IonItem>
                        <IonLabel>Treffpunkt</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel> TBA </IonLabel>
                    </IonItem>

                    <IonItem>
                        <IonLabel>Ziel</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>{{ trip.destination }}</IonLabel>
                    </IonItem>
                </IonList>
            </div>

        </IonAccordion>
    </IonAccordionGroup>
</template>

<style>
ion-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
}
</style>