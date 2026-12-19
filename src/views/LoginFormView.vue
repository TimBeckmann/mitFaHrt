<script setup lang="ts">
import { login } from "@/utils/loginUser";
import { validateEmail, validatePassword } from "@/utils/validation";
import {
   IonPage,
   IonContent,
   IonInput,
   IonInputPasswordToggle,
   IonButton,
   IonText,
   IonIcon,
} from "@ionic/vue";
import { warning } from "ionicons/icons";
import { ref } from "vue";

const password = ref("");
const email = ref("");
const showText = ref(false);

function handleLogin() {
   if (!validatePassword(password.value)) {
      showText.value = true;
      return;
   }
   if (!validateEmail(email.value)) {
      showText.value = true;
      return;
   }

   login(email.value, password.value).catch(() => {
      showText.value = true;
   });
}
</script>

<template>
   <IonPage>
      <IonContent>
         <div id="loginContainer">
            <form id="loginForm">
               <IonText
                  color="warning"
                  v-if="showText"
               >
                  <IonIcon :icon="warning"></IonIcon> Invalid email or password!
               </IonText>
               <IonInput
                  v-model="email"
                  type="email"
                  placeholder="E-Mail"
               >
               </IonInput>
               <IonInput
                  v-model="password"
                  type="password"
                  placeholder="Password"
               >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
               </IonInput>
               <IonButton @click="handleLogin()"> Login </IonButton>
            </form>
         </div>
      </IonContent>
   </IonPage>
</template>

<style>
#loginForm {
   padding: 1rem;
   display: flex;
   flex-direction: column;
   gap: 1rem;
   background-color: #545454;
   width: 95%;
   border-radius: 0.5rem;
}

#loginContainer {
   display: flex;
   align-items: center;
   justify-content: center;
   height: 100%;
}
</style>
