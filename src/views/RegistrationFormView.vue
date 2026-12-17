<script setup lang="ts">
import { registerUser } from "@/utils/registerUser";
import {
   IonContent,
   IonPage,
   IonInput,
   IonButton,
   IonInputPasswordToggle,
   IonAlert,
} from "@ionic/vue";
import { ref } from "vue";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const MAX_EMAIL_LENGTH = 254;

const email = ref("");
const display_name = ref("");
const password = ref("");
const passwordRepeat = ref("");

const emailValid = ref<boolean>();
const display_nameValid = ref<boolean>();
const passwordValid = ref<boolean>();

const isOpen = ref(false);
const alertButtons = ["Close"];
const alertMessage = ref("");

function register() {
   if (!validateForm()) {
      return;
   }

   registerUser(email.value, password.value, display_name.value).catch((error) => {
      setOpen(true);
      alertMessage.value = error.message;
   });
}

const setOpen = (state: boolean) => {
   isOpen.value = state;
};

function validateForm(): boolean {
   let isValid: boolean = true;
   if (!validateDisplayName()) {
      isValid = false;
   }
   if (!validatePasswords()) {
      isValid = false;
   }
   if (!validateEmail()) {
      isValid = false;
   }
   return isValid;
}

function validateEmail(): boolean {
   if (!email.value || email.value.length > MAX_EMAIL_LENGTH) {
      emailValid.value = false;
      return false;
   }
   if (EMAIL_REGEX.test(email.value.trim())) {
      emailValid.value = true;
      return true;
   } else {
      emailValid.value = false;
      return false;
   }
}

function validateDisplayName(): boolean {
   if (display_name.value.trim().length > 4) {
      display_nameValid.value = true;
      return true;
   } else {
      display_nameValid.value = false;
      return false;
   }
}

function validatePasswords(): boolean {
   if (password.value.length < 6 || passwordRepeat.value.length < 6) {
      passwordValid.value = false;
      return false;
   }
   if (password.value === passwordRepeat.value) {
      passwordValid.value = true;
      return true;
   } else {
      passwordValid.value = false;
      return false;
   }
}
</script>

<template>
   <IonPage>
      <IonContent>
         <div id="registerContainer">
            <form id="registerForm">
               <IonInput
                  :class="{
                     'ion-valid': display_nameValid == true,
                     'ion-invalid': display_nameValid == false,
                     'ion-touched': display_nameValid == false,
                  }"
                  type="text"
                  placeholder="Display Name"
                  v-model="display_name"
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
                     'ion-valid': passwordValid == true,
                     'ion-invalid': passwordValid == false,
                     'ion-touched': passwordValid == false,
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
