
import { Tabs } from 'expo-router';

export default function OngletsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#087F8C',
        headerStyle: { backgroundColor: '#123B70' },
        headerTintColor: '#FFFFFF',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil' }}
      />

      <Tabs.Screen
        name="services"
        options={{ title: 'Activités' }}
      />

      <Tabs.Screen
        name="infos"
        options={{ title: 'Infos' }}
      />
    </Tabs>
  );
}
