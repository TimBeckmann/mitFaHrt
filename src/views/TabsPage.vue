<script setup lang="ts">
import { IonLabel, IonPage, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/vue';


</script>

<template>
    <IonPage>
        <IonTabs>
            <IonRouterOutlet></IonRouterOutlet>
            <IonTabBar slot="bottom">
                
                <IonTabButton tab="home" href="/tabs/home">
                    <IonLabel>
                        Home
                    </IonLabel>
                </IonTabButton>

                <IonTabButton tab="map" href="/tabs/map">
                    <IonLabel>
                        Map
                    </IonLabel>
                </IonTabButton>

                <IonTabButton tab="settings" href="/tabs/settings">
                    <IonLabel>
                        Settings
                    </IonLabel>
                </IonTabButton>

            </IonTabBar>
        </IonTabs>
    </IonPage>

</template>

<style></style>