import { supabase } from "@/utils/supabase";

export async function login(email: string, password: string): Promise<void> {
    const { error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });
    if (error != null) {
        throw error;
    }
};

export async function logOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error != null) {
        throw error;
    }
};
