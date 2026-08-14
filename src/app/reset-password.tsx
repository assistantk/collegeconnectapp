import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'
import * as Linking from 'expo-linking'
import { supabase } from '../../lib/supabase'

export default function ResetPasswordScreen() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const restoreSession = async (url?: string | null) => {
      if (url) {
        const parameters = new URLSearchParams(url.split('#')[1] ?? url.split('?')[1] ?? '')
        const accessToken = parameters.get('access_token')
        const refreshToken = parameters.get('refresh_token')
        if (accessToken && refreshToken) {
          const { error: sessionError } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          })
          if (sessionError) setError(sessionError.message)
        }
      }
      const { data } = await supabase.auth.getSession()
      setReady(Boolean(data.session))
    }

    void Linking.getInitialURL().then(restoreSession)
    const linkingSubscription = Linking.addEventListener('url', ({ url }) => void restoreSession(url))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) setReady(Boolean(session))
    })
    return () => {
      linkingSubscription.remove()
      subscription.unsubscribe()
    }
  }, [])

  const updatePassword = async () => {
    setError(null)
    if (password.length < 8) {
      setError('Choose a password with at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (updateError) {
      setError(updateError.message)
      return
    }
    Alert.alert('Password updated', 'You can now sign in with your new password.', [
      { text: 'Sign in', onPress: () => router.replace('/login') },
    ])
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#8B5CF6']} style={styles.header}>
        <Text style={styles.title}>Set a new password</Text>
        <Text style={styles.subtitle}>Secure your CampusConnect account</Text>
      </LinearGradient>
      <View style={styles.form}>
        {!ready && <Text style={styles.notice}>Open this screen using the link from your password-reset email.</Text>}
        {error && <Text style={styles.error}>{error}</Text>}
        <Text style={styles.label}>New password</Text>
        <TextInput autoComplete="new-password" editable={!loading && ready} onChangeText={setPassword} placeholder="At least 8 characters" placeholderTextColor="#94A3B8" secureTextEntry style={styles.input} value={password} />
        <Text style={styles.label}>Confirm new password</Text>
        <TextInput autoComplete="new-password" editable={!loading && ready} onChangeText={setConfirmPassword} placeholder="Re-enter your password" placeholderTextColor="#94A3B8" secureTextEntry style={styles.input} value={confirmPassword} />
        <Pressable disabled={!ready || loading} onPress={updatePassword}>
          <LinearGradient colors={['#4F46E5', '#8B5CF6']} style={[styles.button, (!ready || loading) && styles.buttonDisabled]}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Update Password</Text>}
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 28, paddingTop: 84, paddingBottom: 38 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 15, marginTop: 8 },
  form: { gap: 12, padding: 28 },
  notice: { backgroundColor: '#EFF6FF', borderRadius: 10, color: '#1D4ED8', padding: 12 },
  error: { backgroundColor: '#FEF2F2', borderRadius: 10, color: '#B91C1C', padding: 12 },
  label: { color: '#475569', fontSize: 12, fontWeight: '700', marginTop: 8, textTransform: 'uppercase' },
  input: { borderColor: '#DCE3ED', borderRadius: 14, borderWidth: 2, color: '#1E293B', fontSize: 16, paddingHorizontal: 16, paddingVertical: 14 },
  button: { alignItems: 'center', borderRadius: 14, marginTop: 18, minHeight: 54, justifyContent: 'center' },
  buttonDisabled: { opacity: 0.55 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '800' },
})
