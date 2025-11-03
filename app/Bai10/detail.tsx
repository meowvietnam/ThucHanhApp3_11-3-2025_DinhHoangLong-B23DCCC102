// app/Bai10/detail.tsx
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function StudentDetail() {
  const { name, major } = useLocalSearchParams<{ name: string; major: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📘 Thông tin sinh viên</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Họ tên:</Text>
        <Text style={styles.value}>{name}</Text>

        <Text style={styles.label}>Ngành học:</Text>
        <Text style={styles.value}>{major}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eef2f3' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  value: { fontSize: 16, color: '#333', marginTop: 4 },
});
