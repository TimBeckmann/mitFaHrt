<script setup lang="ts">
import { registerUser } from "@/utils/registerUser";
import { validateForm } from "@/utils/validation";
import {
   IonContent,
   IonPage,
   IonInput,
   IonButton,
   IonInputPasswordToggle,
   IonAlert,
} from "@ionic/vue";
import { ref } from "vue";

const email = ref("");
const displayName = ref("");
const password = ref("");
const passwordRepeat = ref("");

const emailValid = ref<boolean>();
const displayNameValid = ref<boolean>();
const passwordsValid = ref<boolean>();

const isOpen = ref(false);
const alertButtons = ["Close"];
const alertMessage = ref("");

function register() {
   const results = validateForm(
      displayName.value,
      email.value,
      password.value,
      passwordRepeat.value,
   );
   if (!results.isFormValid) {
      emailValid.value = results.isEmailValid;
      displayNameValid.value = results.isDisplayNameValid;
      passwordsValid.value = results.arePasswordsValid;
      return;
   }

   registerUser(email.value, password.value, displayName.value).catch((error) => {
      setOpen(true);
      alertMessage.value = error.message;
   });
}

const setOpen = (state: boolean) => {
   isOpen.value = state;
};
</script>

<template>
   <IonPage>
      <IonContent>
         <div id="registerContainer">
            <form id="registerForm">
               <IonInput
                  :class="{
                     'ion-valid': displayNameValid == true,
                     'ion-invalid': displayNameValid == false,
                     'ion-touched': displayNameValid == false,
                  }"
                  type="text"
                  placeholder="Display Name"
                  v-model="displayName"
                  error-text="Display name needs to longer the 4 characters"
               >
               </IonInput>
               <IonInput
                  :class="{
                     'ion-valid': emailValid == true,
                     'ion-invalid': emailValid == false,
                     'ion-touched': emailValid == false,
                  }"
                  type="email"
                  placeholder="E-Mail"
                  v-model="email"
                  error-text="Invalid email"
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
                  :class="{
                     'ion-valid': passwordsValid == true,
                     'ion-invalid': passwordsValid == false,
                     'ion-touched': passwordsValid == false,
                  }"
                  type="password"
                  placeholder="Password again"
                  v-model="passwordRepeat"
                  error-text="Passwords don't match"
               >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
               </IonInput>
               <IonButton @click="register"> Register </IonButton>
            </form>
         </div>
         <IonAlert
            :is-open="isOpen"
            header="Something went wrong"
            :message="alertMessage"
            :buttons="alertButtons"
            @didDismiss="setOpen(false)"
         >
         </IonAlert>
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
