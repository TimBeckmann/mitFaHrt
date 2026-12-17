<script setup lang="ts">
import { IonContent, IonPage, IonInput, IonButton, IonInputPasswordToggle } from "@ionic/vue";
import { supabase } from "@/utils/supabase";
import { ref } from "vue";

const emailField = ref();
const display_nameField = ref();
const passwordField = ref();
const passwordRepeatField = ref();

const email = ref("");
const display_name = ref("");
const password = ref("");
const passwordRepeat = ref("");

async function register() {
   if (validateForm()) {
      /*
        const { user, session, error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
            data: {
                display_name: display_name.value
            }
        }
    });
    console.error(error);
    */
   } else {
      return;
   }
}

function validateForm(): boolean {
   let isValid: boolean = true;
   if (!validateDisplayName()) {
      isValid = false;
   }
   if (!validatePasswords()) {
      isValid = false;
   }

   return isValid;
}

function validateEmail(): boolean {}

function validateDisplayName() {
   display_nameField.value.$el.classList.remove("ion-valid");
   display_nameField.value.$el.classList.remove("ion-invalid");

   if (display_name.value.trim().length > 4) {
      return true;
   } else {
      display_nameField.value.$el.classList.add("ion-invalid");
      return false;
   }
}

function validatePasswords(): boolean {
   passwordField.value.$el.classList.remove("ion-valid");
   passwordField.value.$el.classList.remove("ion-invalid");

   passwordRepeatField.value.$el.classList.remove("ion-valid");
   passwordRepeatField.value.$el.classList.remove("ion-invalid");

   if (password.value === passwordRepeat.value) {
      return true;
   } else {
      passwordField.value.$el.classList.add("ion-invalid");
      passwordRepeatField.value.$el.classList.add("ion-invalid");
      return false;
   }
}

const markPasswordAsTouched = () => {
   passwordRepeatField.value.$el.classList.add("ion-touched");
};

const markDisplayNameAsTouched = () => {
   display_nameField.value.$el.classList.add("ion-touched");
};
</script>

<template>
   <IonPage>
      <IonContent>
         <div id="registerContainer">
            <form id="registerForm">
               <IonInput
                  type="text"
                  placeholder="Display Name"
                  ref="display_nameField"
                  v-model="display_name"
                  error-text="Display name needs to longer the 4 characters"
                  @ion-blur="markDisplayNameAsTouched"
               >
               </IonInput>
               <IonInput
                  type="email"
                  placeholder="E-Mail"
                  ref="emailField"
                  v-model="email"
               >
               </IonInput>
               <IonInput
                  type="password"
                  placeholder="Password"
                  ref="passwordField"
                  v-model="password"
               >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
               </IonInput>
               <IonInput
                  type="password"
                  placeholder="Password again"
                  ref="passwordRepeatField"
                  v-model="passwordRepeat"
                  error-text="Passwords don't match"
                  @ionBlur="markPasswordAsTouched"
               >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
               </IonInput>
               <IonButton @click="register"> Register </IonButton>
            </form>
         </div>
      </IonContent>
   </IonPage>
</template>

<style scoped>
#registerForm {
   padding: 1rem;
   display: flex;
   flex-direction: column;
   gap: 1rem;
   background-color: #545454;
   width: 95%;
   border-radius: 0.5rem;
}

#registerContainer {
   display: flex;
   align-items: center;
   justify-content: center;
   height: 100%;
}
</style>
