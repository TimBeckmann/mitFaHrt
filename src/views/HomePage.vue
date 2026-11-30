<template>
  <IonTabs>
    <IonTab tab="home-tab">
      <IonPage id="home-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Homepage</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>

        </IonContent>
      </IonPage>
    </IonTab>

    <IonTab tab="map-tab">
      <IonPage id="map-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Karte</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          <IonHeader>
            <IonToolbar>
              <IonTitle size="large">Toolbar</IonTitle>
            </IonToolbar>
          </IonHeader>

          <div id="container">
            <p>Test 2</p>
          </div>
        </IonContent>
      </IonPage>
    </IonTab>

    <IonTab tab="carpools-tab">
      <IonPage id="carpools-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Fahrgemeinschaften</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          <IonHeader>
            <IonToolbar>
              <IonTitle size="large">Toolbar</IonTitle>
            </IonToolbar>
          </IonHeader>
          <div id="container">
            <p>Test 3</p>
          </div>
        </IonContent>
      </IonPage>
    </IonTab>

    <IonTab tab="settings-tab">
      <IonPage id="settings-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Einstellungen</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          <IonHeader>
            <IonToolbar>
              <IonTitle size="large">Toolbar</IonTitle>
            </IonToolbar>
          </IonHeader>
          <div id="container">
            <p>Test 4</p>
          </div>
          <UserRatingGroup>
            
          </UserRatingGroup>
        </IonContent>
      </IonPage>
    </IonTab>

    <IonTabBar slot="bottom">
      <IonTabButton tab="home-tab">
        <IonIcon :icon="homeOutline"/>
      </IonTabButton>
      <IonTabButton tab="map-tab">
        <IonIcon :icon="globeOutline"/>
      </IonTabButton>
      <IonTabButton tab="carpools-tab">
        <IonIcon :icon="people"/>
      </IonTabButton>
      <IonTabButton tab="settings-tab">
        <IonIcon :icon="settingsOutline"/>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>


</template>

<script setup lang="ts">
import UserRatingGroup from '@/components/UserRatingGroup.vue';
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTab,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonTitle,
  IonToolbar
} from '@ionic/vue';
import { settingsOutline, homeOutline, globeOutline, people} from 'ionicons/icons';
</script>

<style scoped>
#container {
  text-align: center;

  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;

  color: #8c8c8c;

  margin: 0;
}

#container a {
  text-decoration: none;
}
</style>
