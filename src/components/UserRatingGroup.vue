<script setup lang="ts">
import { IonCheckbox, IonItem } from '@ionic/vue';
import { computed, ref } from 'vue';
import { Tables } from '@/utils/database.types';

const props = defineProps({
    is_good: {
        type: Boolean,
        default: false
    }
});

const ratings = defineModel<Tables<'Ratings'>[]>({
    required: true
});

const userRatings = ref<Tables<'Rating_For_User'>[]>([]);
const isRatingActive = ref<Record<number, boolean>>({});

ratings.value.forEach(rating => {
    if (rating.id === undefined) return;
    isRatingActive.value[rating.id] = userRatings.value.some(userRating =>
        userRating.rating_id == rating.id
    )
});

const filteredRatings = computed(() =>
    ratings.value.filter(rating =>
        rating.is_good === props.is_good
    )
);
</script>

<template>
    <div class="container" :class="is_good ? 'good' : 'bad'">
        <IonItem v-for="value in filteredRatings" :key="value.id" class="color"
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
    --background: #f7f8f57c;
    --color: #34483a;
}

.container.bad ion-item.color {
    --background: #faf6f57c;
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