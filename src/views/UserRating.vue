<script setup lang="ts">
import UserRatingGroup from '@/components/UserRatingGroup.vue';
import { Tables } from '@/utils/database.types';
import { supabase } from '@/utils/supabase';
import { IonContent, IonPage } from '@ionic/vue';
import { onMounted, ref } from 'vue';


const ratings = ref<Tables<'Ratings'>[]>([]);

async function loadRatings() {
    const { data, error } = await supabase
        .from('Ratings')
        .select('*');

    if (error) {
        console.error(error);
        return;
    }

    ratings.value = data;
}

onMounted(loadRatings);
</script>

<template>
    <IonPage>
        <IonContent>
            <UserRatingGroup v-model="ratings" :is_good="true" />
            <UserRatingGroup v-model="ratings" :is_good="false" />
        </IonContent>
    </IonPage>
</template>

<style></style>