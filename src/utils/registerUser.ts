import { supabase } from "./supabase";

export async function registerUser(email: string, password: string, display_name: string): Promise<void> {
    const { error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                display_name: display_name
            }
        }
    });
    console.error(error)
    if (error != null) {
        throw new Error(error.message);
    }
}
