// app/Bai5/index.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function Bai5() {
  const [scores, setScores] = useState({ toan: '', ly: '', hoa: '' });
  const [average, setAverage] = useState<number | null>(null);

  const handleCalculate = () => {
    const { toan, ly, hoa } = scores;
    const avg = (Number(toan) + Number(ly) + Number(hoa)) / 3;
    setAverage(avg);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 Bài 5 – Tính điểm trung bình</Text>
      {['toan', 'ly', 'hoa'].map((subject) => (
        <TextInput
          key={subject}
          placeholder={`Nhập điểm ${subject}`}
          style={styles.input}
          keyboardType="numeric"
          onChangeText={(text) => setScores({ ...scores, [subject]: text })}
          value={scores[subject as keyof typeof scores]}
        />
      ))}
      <Button title="Tính điểm" onPress={handleCalculate} />
      {average !== null && (
        <Text style={styles.result}>Điểm trung bình: {average.toFixed(2)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, width: '80%', padding: 10, marginVertical: 5, borderRadius: 8 },
  result: { marginTop: 20, fontSize: 18, color: 'blue' },
});
