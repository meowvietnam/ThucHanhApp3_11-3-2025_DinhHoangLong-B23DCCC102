// app/index.tsx
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  // Danh sách các bài
  const lessons = [
    { title: 'Bài 2 – Xin chào React Native', path: '/Bai2' },
    { title: 'Bài 3 – Giao diện cơ bản', path: '/Bai3' },
    { title: 'Bài 4 – Danh thiếp cá nhân', path: '/Bai4' },
    { title: 'Bài 5 – Tính điểm trung bình', path: '/Bai5' },
    { title: 'Bài 6 – Đổi màu nền', path: '/Bai6' },
    { title: 'Bài 7 – Danh sách công việc', path: '/Bai7' },
    { title: 'Bài 8 – App 2 màn hình', path: '/Bai8' },
    { title: 'Bài 9 – Tab Navigation', path: '/Bai9' },
    { title: 'Bài 10 – Danh sách sinh viên', path: '/Bai10' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🧭 Menu Bài Tập React Native</Text>
      <View style={{ width: '100%', alignItems: 'center' }}>
        {lessons.map((item, index) => (
          <Link
            key={index}
            href={item.path as any} // ép kiểu để tránh lỗi TS
            asChild
          >
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    backgroundColor: '#f0f4f8',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    width: '90%',
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
});
