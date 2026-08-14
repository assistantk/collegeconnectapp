import { Tabs } from 'expo-router'

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="friends" />
      <Tabs.Screen name="forum" />
      <Tabs.Screen name="profile" />
    </Tabs>
  )
}
