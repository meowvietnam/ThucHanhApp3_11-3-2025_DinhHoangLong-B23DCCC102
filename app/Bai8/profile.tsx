import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Hồ sơ cá nhân</Text>
      <Text style={styles.info}>Họ tên: Đinh Hoàng Long</Text>
      <Text style={styles.info}>Tuổi: 20</Text>
      <Text style={styles.info}>Email: dinhhoanglong2005@gmail.com</Text>

      <Button title="⬅️ Quay lại" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, marginVertical: 4 },
});
