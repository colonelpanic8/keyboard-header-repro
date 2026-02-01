import { useState } from 'react';
import { StyleSheet, TextInput, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabTwoScreen() {
  const insets = useSafeAreaInsets();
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
      contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 10 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>NO HEADER - Same Form</Text>

      <Text style={styles.description}>
        This tab has headerShown: false. Compare keyboard behavior:
      </Text>
      <Text style={styles.bullet}>• Does scrolling work when keyboard is open?</Text>
      <Text style={styles.bullet}>• Can you reach all fields?</Text>

      <Text style={styles.sectionTitle}>Try the same steps:</Text>
      <Text style={styles.step}>1. Focus Field 4 or 5</Text>
      <Text style={styles.step}>2. Try to scroll down to Fields 7 and 8</Text>
      <Text style={styles.step}>3. Compare behavior to Tab One (with header)</Text>

      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
        <View key={num} style={styles.field}>
          <Text style={styles.label}>Field {num}</Text>
          <TextInput
            style={styles.input}
            placeholder={num >= 6 ? `Field ${num} - CAN YOU SCROLL HERE?` : `Enter value for field ${num}...`}
            value={values[`field${num}` as keyof typeof values]}
            onChangeText={updateField(`field${num}`)}
            placeholderTextColor={num >= 6 ? '#27ae60' : '#999'}
          />
        </View>
      ))}

      <View style={styles.bottomContent}>
        <Text style={styles.bottomText}>
          ⬆️ CAN YOU SCROLL TO SEE THIS WITH KEYBOARD OPEN?
        </Text>
        <Text style={styles.bottomText}>
          Compare this tab (no header) vs Tab One (with header)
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
    color: '#27ae60',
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
    backgroundColor: '#efe',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#27ae60',
  },
  bottomText: {
    textAlign: 'center',
    color: '#27ae60',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
  },
});
