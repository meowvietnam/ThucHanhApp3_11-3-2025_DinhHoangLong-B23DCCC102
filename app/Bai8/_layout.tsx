import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Trang chủ' }} />
      <Stack.Screen name="profile" options={{ title: 'Hồ sơ cá nhân' }} />
    </Stack>
  );
}