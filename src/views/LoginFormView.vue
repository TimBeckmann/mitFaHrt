<script setup lang="ts">
import { IonPage, IonContent, IonInput, IonInputPasswordToggle, IonButton } from "@ionic/vue";
</script>

<script setup lang="ts"></script>

<template>
   <IonPage>
      <IonContent>
         <div id="loginContainer">
            <form id="loginForm">
               <IonInput
                  type="email"
                  placeholder="E-Mail"
               >
               </IonInput>
               <IonInput
                  type="password"
                  placeholder="Password"
               >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
               </IonInput>
               <IonButton> Login </IonButton>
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
