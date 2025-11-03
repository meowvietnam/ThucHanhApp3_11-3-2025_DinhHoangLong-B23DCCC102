// app/Bai6/index.tsx
import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function Bai6() {
  const [bgColor, setBgColor] = useState('white');

  const colors = ['#FFB6C1', '#87CEFA', '#90EE90', '#FFD700', '#FFA07A'];

  const changeColor = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Button title="Đổi màu nền" onPress={changeColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
