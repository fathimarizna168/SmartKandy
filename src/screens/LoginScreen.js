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
  View,
} from 'react-native';

import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';
import { validateLogin } from '../validation';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  function handleLogin() {
    const foundErrors = validateLogin({ email, password });
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }
    // There is no server yet, so any valid email and password are accepted.
    // replace() removes Login from the history, so Back does not return here.
    navigation.replace('Home');
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../../assets/login-photo.png')}
          style={styles.photo}
          accessibilityLabel="White colonial building in Kandy"
        />

        <View style={styles.form}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to continue to Smart Kandy</Text>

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

          <TouchableOpacity
            style={styles.forgot}
            onPress={() =>
              Alert.alert('Forgot Password', 'Password reset is coming soon.')
            }
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <PrimaryButton title="Log In" onPress={handleLogin} />
          <Text style={styles.or}>Or continue with Google</Text>
          <PrimaryButton
            title="Continue with Google"
            icon={require('../../assets/google-icon.png')}
            onPress={() =>
              Alert.alert('Google', 'Google sign-in is coming soon.')
            }
          />

          <Text style={styles.question}>Don’t have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingBottom: 32 },
  photo: { width: '100%', height: 226, resizeMode: 'cover' },
  form: { paddingHorizontal: 35, paddingTop: 12 },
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
    marginBottom: 32,
  },
  forgot: { alignSelf: 'flex-end', paddingVertical: 8, marginBottom: 24 },
  forgotText: { fontSize: 12, fontWeight: 'bold', color: colors.text },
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
