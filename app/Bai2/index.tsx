import { StyleSheet, Text, View } from 'react-native';

export default function Bai2() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Xin chào React Native!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});