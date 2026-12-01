<script setup lang="ts">
import { IonCheckbox, IonItem } from '@ionic/vue';
import { ref } from 'vue';

defineProps({
    color: {
        type: String,
        default: 'bad'
    }
})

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
    <div class="container" :class="color">
        <IonItem v-for="value in ratings.values()" v-bind:key="value.id" class="color"
            :class="{ 'checked-item': isRatingActive[value.id] }">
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
    --justify-content: center;
}

/*------------------------------------*/
/*Unchecked*/
.container.good ion-item.color {
    --background: #f7f8f5;
    --color: #34483a;
}

.container.bad ion-item.color {
    --background: #faf6f5;
    --color: #59413f;
}

/*------------------------------------*/
/*Checked*/
.container.good ion-item.color.checked-item {
    --background: #49664f;
    --color: #ffffff;
}

.container.bad ion-item.color.checked-item {
    --background: #454b48;
    --color: #ffffff;
}

/*------------------------------------*/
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

/*------------------------------------*/
div .good {
    background-color: rgba(178, 236, 200, 100);
}

div .bad {
    background-color: rgba(255, 193, 193, 100);
}
</style>