// app/Bai10/index.tsx
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Student {
  id: number;
  name: string;
  major: string;
}

export default function Bai10() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'Nguyễn Văn A', major: 'Công nghệ thông tin' },
    { id: 2, name: 'Trần Thị B', major: 'Kinh tế' },
  ]);
  const [name, setName] = useState('');
  const [major, setMajor] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !major.trim()) return;
    setStudents([...students, { id: Date.now(), name, major }]);
    setName('');
    setMajor('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 Danh sách sinh viên</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Họ tên"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Ngành học"
          value={major}
          onChangeText={setMajor}
        />
        <Button title="Thêm sinh viên" onPress={handleAdd} />
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: '/Bai10/detail',
              params: { name: item.name, major: item.major },
            }}
            asChild
          >
            <TouchableOpacity style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.major}>{item.major}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f4f6f8' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  form: { marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  major: { color: '#666' },
});
