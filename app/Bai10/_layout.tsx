// app/Bai10/_layout.tsx
import { Stack } from 'expo-router';

export default function Bai10Layout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#007AFF' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="index" options={{ title: 'Danh sách sinh viên' }} />
      <Stack.Screen name="detail" options={{ title: 'Chi tiết sinh viên' }} />
    </Stack>
  );
}
