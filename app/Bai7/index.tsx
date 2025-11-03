// app/Bai7/index.tsx
import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Bai7() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Danh sách công việc</Text>
      <TextInput
        placeholder="Nhập công việc"
        style={styles.input}
        value={task}
        onChangeText={setTask}
      />
      <Button title="Thêm" onPress={addTask} />

      <FlatList
        data={tasks}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => removeTask(index)} style={styles.taskItem}>
            <Text>{item}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(_, i) => i.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, borderRadius: 8, marginVertical: 8 },
  taskItem: { padding: 10, backgroundColor: '#f2f2f2', marginVertical: 5, borderRadius: 6 },
});
