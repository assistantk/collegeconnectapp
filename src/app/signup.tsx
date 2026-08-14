import React, { useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'
import { supabase } from '../../lib/supabase'
import { isUniversityEmail, universityEmailHint } from '../../lib/university-email'

export default function SignupScreen() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createAccount = async () => {
    const normalizedEmail = email.trim().toLowerCase()
    setError(null)

    if (!isUniversityEmail(normalizedEmail)) {
      setError(universityEmailHint)
      return
    }
    if (password.length < 8) {
      setError('Choose a password with at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
    })
    setLoading(false)

    if (signUpError) {
      setError(signUpError.message)
      return
    }
    if (!data.user) {
      setError('We could not create your account. Please try again.')
      return
    }
    if (!data.session) {
      Alert.alert(
        'Check your email',
        'We sent a confirmation link to your university email. Confirm it, then return here to sign in.',
        [{ text: 'Go to sign in', onPress: () => router.replace('/login') }]
      )
      return
    }

    router.replace('/(tabs)/home' as never)
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <LinearGradient colors={['#4F46E5', '#8B5CF6']} style={styles.header}>
        <Text style={styles.brand}>CampusConnect</Text>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.subtitle}>Join your verified campus network</Text>
      </LinearGradient>

      <View style={styles.form}>
        {error && <Text style={styles.error}>{error}</Text>}

        <Text style={styles.label}>University email</Text>
        <TextInput
          autoCapitalize="none"
          autoComplete="email"
          editable={!loading}
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="you@college.ac.in"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={email}
        />
        <Text style={styles.hint}>{universityEmailHint}</Text>

        <Text style={styles.label}>Password</Text>
        <TextInput
          autoComplete="new-password"
          editable={!loading}
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        <Text style={styles.label}>Confirm password</Text>
        <TextInput
          autoComplete="new-password"
          editable={!loading}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter your password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
        />

        <Pressable disabled={loading} onPress={createAccount} style={styles.buttonWrap}>
          <LinearGradient colors={['#4F46E5', '#8B5CF6']} style={[styles.button, loading && styles.buttonDisabled]}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Account</Text>}
          </LinearGradient>
        </Pressable>

        <Pressable disabled={loading} onPress={() => router.replace('/login')}>
          <Text style={styles.signIn}>Already have an account? <Text style={styles.signInLink}>Sign In</Text></Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 28, paddingTop: 84, paddingBottom: 38 },
  brand: { color: '#fff', fontSize: 21, fontWeight: '800', marginBottom: 30 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 15, marginTop: 8 },
  form: { flex: 1, gap: 10, padding: 28 },
  error: { backgroundColor: '#FEF2F2', borderColor: '#FECACA', borderWidth: 1, borderRadius: 10, color: '#B91C1C', padding: 12 },
  label: { color: '#475569', fontSize: 12, fontWeight: '700', marginTop: 8, textTransform: 'uppercase' },
  input: { borderColor: '#DCE3ED', borderRadius: 14, borderWidth: 2, color: '#1E293B', fontSize: 16, paddingHorizontal: 16, paddingVertical: 14 },
  hint: { color: '#64748B', fontSize: 12, marginBottom: 6 },
  buttonWrap: { marginTop: 18 },
  button: { alignItems: 'center', borderRadius: 14, minHeight: 54, justifyContent: 'center' },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  signIn: { color: '#64748B', marginTop: 22, textAlign: 'center' },
  signInLink: { color: '#4F46E5', fontWeight: '800' },
})
