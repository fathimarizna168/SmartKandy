import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';
import { validateSignup } from '../validation';

export default function SignupScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  function handleSignup() {
    const foundErrors = validateSignup({
      fullName,
      email,
      password,
      confirmPassword,
    });
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }
    // There is no server yet, so the account is not saved.
    // reset() clears the history, so Back does not return to the forms.
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../../assets/kandy-logo.png')}
          style={styles.logo}
          accessibilityLabel="Smart Kandy logo"
        />
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join us to get started</Text>

        <FormField
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
          error={errors.fullName}
        />
        <FormField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField
          label="Password"
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
          autoCapitalize="none"
        />
        <FormField
          label="Confirm Password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          error={errors.confirmPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <PrimaryButton title="Sign Up" onPress={handleSignup} />
        <Text style={styles.or}>Or sign up with Google</Text>
        <PrimaryButton
          title="Continue with Google"
          icon={require('../../assets/google-icon.png')}
          onPress={() =>
            Alert.alert('Google', 'Google sign-in is coming soon.')
          }
        />

        <Text style={styles.question}>Already have an account?</Text>
        {/* Signup is always opened from Login, so going back returns there. */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Log In</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingHorizontal: 35, paddingBottom: 32 },
  logo: { width: 72, height: 72, alignSelf: 'center' },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
    marginBottom: 24,
  },
  or: {
    fontSize: 14,
    textAlign: 'center',
    color: colors.text,
    marginVertical: 18,
  },
  question: {
    fontSize: 15,
    textAlign: 'center',
    color: colors.text,
    marginTop: 22,
  },
  link: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.link,
    textDecorationLine: 'underline',
    paddingVertical: 8,
  },
});
