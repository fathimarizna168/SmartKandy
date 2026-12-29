import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../theme';

// A label, a text box and an optional error message.
// Any extra props (value, onChangeText, secureTextEntry...) go to the TextInput.
export default function FormField({ label, error, ...inputProps }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholderTextColor={colors.placeholder}
        accessibilityLabel={label}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 15,
    marginBottom: 6,
  },
  input: {
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.field,
    paddingHorizontal: 18,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.field,
  },
  inputError: { borderColor: colors.error },
  error: { color: colors.error, fontSize: 12, marginLeft: 15, marginTop: 4 },
});
