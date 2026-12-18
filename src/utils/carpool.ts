
import type { Tables } from "./database.types";
import { supabase } from "./supabase";

export async function createNewCarpool(newCarpoolName: string): Promise<void> {
    const { error } = await supabase
        .from('carpools')
        .insert({ name: newCarpoolName });
    if (error != null) {
        throw error;
    }
}

export async function getCarpools(): Promise<Tables<"carpools">[]> {
    const { data, error } = await supabase.from('carpools').select();
    if (error != null) {
        throw error;
    }
    return data;
}

export async function deleteCarpool(id: string): Promise<void> {
    const { error } = await supabase
        .from('carpools').delete().eq("id", id)
    if (error != null) {
        throw error;
    }
}
