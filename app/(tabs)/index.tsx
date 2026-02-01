import { useState } from 'react';
import { StyleSheet, TextInput, View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';

export default function TabOneScreen() {
  const [values, setValues] = useState({
    field1: '',
    field2: '',
    field3: '',
    field4: '',
    field5: '',
    field6: '',
  });

  const updateField = (field: string) => (text: string) => {
    setValues(prev => ({ ...prev, [field]: text }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Keyboard + Header Issue</Text>

        <Text style={styles.description}>
          On Android with edge-to-edge enabled, when focusing inputs at the bottom:
        </Text>
        <Text style={styles.bullet}>• The header moves up off screen</Text>
        <Text style={styles.bullet}>• Content gets buried under the keyboard</Text>
        <Text style={styles.bullet}>• ScrollView doesn't properly adjust</Text>

        <Text style={styles.sectionTitle}>Try focusing the bottom inputs:</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Field 1</Text>
          <TextInput
            style={styles.input}
            placeholder="This one is near the top..."
            value={values.field1}
            onChangeText={updateField('field1')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Field 2</Text>
          <TextInput
            style={styles.input}
            placeholder="Getting lower..."
            value={values.field2}
            onChangeText={updateField('field2')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Field 3</Text>
          <TextInput
            style={styles.input}
            placeholder="Middle of the form..."
            value={values.field3}
            onChangeText={updateField('field3')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Field 4</Text>
          <TextInput
            style={styles.input}
            placeholder="Getting close to bottom..."
            value={values.field4}
            onChangeText={updateField('field4')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Field 5</Text>
          <TextInput
            style={styles.input}
            placeholder="Almost at the bottom..."
            value={values.field5}
            onChangeText={updateField('field5')}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Field 6 (Bottom)</Text>
          <TextInput
            style={styles.input}
            placeholder="TAP HERE - watch the header disappear!"
            value={values.field6}
            onChangeText={updateField('field6')}
            placeholderTextColor="#999"
          />
        </View>

        <Text style={styles.footer}>
          ↑ Focus the input above and watch the header move off screen
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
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
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 16,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  footer: {
    textAlign: 'center',
    color: '#e74c3c',
    fontWeight: '600',
    marginTop: 20,
    fontSize: 14,
  },
});
