import { defineStore } from "pinia";
import { ref } from "vue";

import type { Tables } from "@/utils/database.types";
import { supabase } from "@/utils/supabase";

export const getCarpoolStore = defineStore('carpools', () => {

    const carpools = ref<Tables<'carpools'>[]>([]);
    let channel: ReturnType<typeof supabase.channel> | null = null;

    async function getCarpools() {
        const { error, data } = await supabase.from('carpools').select('*');
        if (error != null) {
            throw error;
        }
        carpools.value = data;
    }

    function subscribeToCarpools() {
        if (channel !== null) {
            return;
        }
        channel = supabase.channel('carpool')
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'carpools'
            }, (payload) => {
                const newCarpool = payload.new as Tables<'carpools'>
                if (!carpools.value.some(carpool => carpool.id === newCarpool.id)) {
                    carpools.value.push(newCarpool);
                }
            }
            ).on('postgres_changes', {
                event: 'UPDATE',
                schema: 'public',
                table: 'carpools'
            }, (payload) => {
                const updatedCarpool = payload.new as Tables<'carpools'>
                carpools.value = carpools.value.map(carpool =>
                    carpool.id === updatedCarpool.id ? updatedCarpool : carpool)
            }
            ).on('postgres_changes', {
                event: 'DELETE',
                schema: 'public',
                table: 'carpools'
            }, (payload) => {
                const oldCarpool = payload.old as Tables<'carpools'>
                carpools.value = carpools.value.filter(carpool => carpool.id != oldCarpool.id);
            }
            ).subscribe();
    }

    async function unsubscribeFromCarpool() {
        if (channel === null) {
            return;
        }
        await supabase.removeChannel(channel);
        channel = null;
    }

    return {
        carpools,
        getCarpools,
        subscribeToCarpools,
        unsubscribeFromCarpool
    }
})
