import { useState } from 'react';
import { StyleSheet, TextInput, View, Text, KeyboardAvoidingView, Platform } from 'react-native';

export default function TabOneScreen() {
  const [text, setText] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Keyboard + Header Issue</Text>
        <Text style={styles.description}>
          On Android with edge-to-edge enabled, when the keyboard opens,
          the entire screen (including the header) moves up instead of
          just the content area adjusting.
        </Text>
        <Text style={styles.description}>
          Tap the input below and observe how the header moves.
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Tap here to open keyboard..."
          value={text}
          onChangeText={setText}
          placeholderTextColor="#999"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  inputContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});
