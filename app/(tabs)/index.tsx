import { useState } from 'react';
import { StyleSheet, TextInput, View, Text, ScrollView } from 'react-native';

export default function TabOneScreen() {
  const [values, setValues] = useState({
    field1: '',
    field2: '',
    field3: '',
    field4: '',
    field5: '',
    field6: '',
    field7: '',
    field8: '',
  });

  const updateField = (field: string) => (text: string) => {
    setValues(prev => ({ ...prev, [field]: text }));
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Keyboard Covers Content Issue</Text>

      <Text style={styles.description}>
        On Android with edge-to-edge enabled, when the keyboard opens:
      </Text>
      <Text style={styles.bullet}>• Content below the focused input is covered by keyboard</Text>
      <Text style={styles.bullet}>• Cannot scroll to see the covered content</Text>
      <Text style={styles.bullet}>• The ScrollView doesn't adjust its bounds</Text>

      <Text style={styles.sectionTitle}>Steps to reproduce:</Text>
      <Text style={styles.step}>1. Focus Field 4 or 5</Text>
      <Text style={styles.step}>2. Try to scroll down to see Fields 7 and 8</Text>
      <Text style={styles.step}>3. Notice you CANNOT scroll - keyboard covers them</Text>

      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
        <View key={num} style={styles.field}>
          <Text style={styles.label}>Field {num}</Text>
          <TextInput
            style={styles.input}
            placeholder={num >= 6 ? `Field ${num} - THIS GETS COVERED BY KEYBOARD` : `Enter value for field ${num}...`}
            value={values[`field${num}` as keyof typeof values]}
            onChangeText={updateField(`field${num}`)}
            placeholderTextColor={num >= 6 ? '#e74c3c' : '#999'}
          />
        </View>
      ))}

      <View style={styles.bottomContent}>
        <Text style={styles.bottomText}>
          ⬆️ YOU SHOULD BE ABLE TO SCROLL HERE WHEN KEYBOARD IS OPEN
        </Text>
        <Text style={styles.bottomText}>
          But with edge-to-edge + header, this content is unreachable!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#e74c3c',
  },
  description: {
    fontSize: 15,
    color: '#666',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 14,
    color: '#666',
    marginLeft: 16,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
  },
  step: {
    fontSize: 14,
    color: '#333',
    marginLeft: 16,
    marginBottom: 4,
  },
  field: {
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  bottomContent: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#fee',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e74c3c',
  },
  bottomText: {
    textAlign: 'center',
    color: '#e74c3c',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
  },
});
