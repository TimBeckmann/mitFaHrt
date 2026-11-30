<script setup lang="ts">
import { IonCheckbox, IonItem } from '@ionic/vue';
import { ref } from 'vue';

interface Rating {
    id: number;
    name: string;
    is_good: boolean;
}

interface RatingForUser {
    rated_user_id: number;
    rating_user_id: number;
    rating_id: number;
    created_at: string;
}

const ratings = ref(new Map<number, Rating>([
    [1, { id: 1, name: 'Rating 1', is_good: true }],
    [2, { id: 2, name: 'Rating 2', is_good: false }],
    [3, { id: 3, name: 'Rating 3', is_good: true }],
    [4, { id: 4, name: 'Rating 4', is_good: false }],
    [5, { id: 5, name: 'Rating 5', is_good: true }]
]));

const userRatings: RatingForUser[] = [
    { rated_user_id: 1, rating_user_id: 1, rating_id: 1, created_at: '2023-01-01' },
    { rated_user_id: 1, rating_user_id: 2, rating_id: 2, created_at: '2023-01-02' },
    { rated_user_id: 1, rating_user_id: 3, rating_id: 3, created_at: '2023-01-03' }
];



const isRatingActive = ref<Record<number, boolean>>({});

ratings.value.forEach(rating => {
    isRatingActive.value[rating.id] = userRatings.some(userRating =>
        userRating.rating_id == rating.id
    )
});

</script>

<template>
    <div class="container">
        <IonItem v-for="value in ratings.values()" v-bind:key="value.id" :class="{ 'checked-item': isRatingActive[value.id] }">
            <IonCheckbox v-model="isRatingActive[value.id]" :value="isRatingActive[value.id]">
                {{ value.name }}
            </IonCheckbox>
        </IonItem>
    </div>
</template>

<style>
ion-item {
    text-align: center;
    margin: 0.5rem;
    border-radius: 0.5rem;
    --inner-border-width: 0;
    --ion-item-background: rgba(255, 193, 193, 100);
    --justify-content: center;
}

ion-item.checked-item {
    --ion-item-background: green;
}

ion-checkbox .item-cover {
    display: none;
}

ion-checkbox::part(container) {
    display: none;
}

ion-checkbox::part(label) {
    width: 100%;
    text-align: center;
    margin-inline: 0;
}

.container {
    padding: 2rem;
    background-color: rgba(178, 236, 200, 100);
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
}
</style>