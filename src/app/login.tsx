import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path, Circle, Polyline, Rect, Line } from 'react-native-svg'
import { useRouter } from 'expo-router'
import * as WebBrowser from 'expo-web-browser'
import * as Linking from 'expo-linking'
import { supabase } from '../../lib/supabase'
import { isUniversityEmail, universityEmailHint } from '../../lib/university-email'

WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const isValidUniversityEmail = isUniversityEmail(email)
  const showUniversityEmailWarning = email.length > 0 && !isValidUniversityEmail

  // Where to send the user after a successful login.
  // Change this to match your actual post-login route.
  const goToApp = () => router.replace('/(tabs)/home' as any)
  const goToRegister = () => router.push('/signup')

  const handleEmailLogin = async () => {
    setErrorMsg(null)

    if (!email || !password) {
      setErrorMsg('Please enter your email and password.')
      return
    }
    if (!isValidUniversityEmail) {
      setErrorMsg(universityEmailHint)
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    setLoading(false)

    if (error) {
      setErrorMsg(
        error.message.toLowerCase().includes('invalid login credentials')
          ? 'No matching account was found. Create an account first, or reset your password.'
          : error.message
      )
      return
    }

    goToApp()
  }

  const handleGoogleLogin = async () => {
    setErrorMsg(null)
    setGoogleLoading(true)

    try {
      // "campusconnect" here must match the "scheme" in your app.json
      const redirectTo = Linking.createURL('auth/callback')

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      })

      if (error || !data?.url) {
        setErrorMsg(error?.message ?? 'Could not start Google sign-in.')
        setGoogleLoading(false)
        return
      }

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo)

      if (result.type === 'success' && result.url) {
        const { url } = result
        // Supabase returns the session tokens as URL fragments (#access_token=...)
        const paramsString = url.split('#')[1] ?? url.split('?')[1] ?? ''
        const params = new URLSearchParams(paramsString)
        const access_token = params.get('access_token')
        const refresh_token = params.get('refresh_token')

        if (access_token && refresh_token) {
          const { error: sessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          })
          if (sessionError) {
            setErrorMsg(sessionError.message)
            setGoogleLoading(false)
            return
          }
          setGoogleLoading(false)
          goToApp()
          return
        }
        setErrorMsg('Google sign-in did not return a valid session.')
      }
    } catch (err: any) {
      setErrorMsg(err?.message ?? 'Google sign-in failed.')
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleAppleLogin = () => {
    Alert.alert('Coming soon', "Apple sign-in isn't wired up yet.")
  }

  const handleForgotPassword = async () => {
    setErrorMsg(null)
    if (!isUniversityEmail(email)) {
      setErrorMsg(`Enter your university email first. ${universityEmailHint}`)
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: Linking.createURL('reset-password'),
    })
    setLoading(false)

    if (error) {
      setErrorMsg(error.message)
      return
    }

    Alert.alert('Check your email', 'We sent a password-reset link to your university email.')
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <LinearGradient
            colors={['#4F46E5', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={[styles.heroBlob, styles.heroBlobCyan]} />
          <View style={[styles.heroBlob, styles.heroBlobPurple]} />
          <View style={[styles.floatShape, styles.floatShape1]} />
          <View style={[styles.floatShape, styles.floatShape2]} />
          <View style={[styles.floatShape, styles.floatShape3]} />

          <View style={styles.heroContent}>
            <View style={styles.brandRow}>
              <LinearGradient
                colors={['#4F46E5', '#8B5CF6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.brandIcon}
              >
                <Svg width={20} height={20} viewBox="0 0 52 52" fill="white">
                  <Circle cx={26} cy={26} r={8} fill="white" />
                </Svg>
              </LinearGradient>
              <Text style={styles.brandText}>CampusConnect</Text>
            </View>
            <Text style={styles.heroTitle}>Welcome back 👋</Text>
            <Text style={styles.heroSub}>Sign in to your campus network</Text>
          </View>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {errorMsg && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          )}

          {/* Email */}
          <View>
            <Text style={styles.label}>University Email</Text>
            <View
              style={[
                styles.inputWrap,
                focused === 'email' && styles.inputWrapFocused,
              ]}
            >
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                <Path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Polyline points="22,6 12,13 2,6" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <TextInput
                value={email}
                onChangeText={setEmail}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                placeholder="you@college.ac.in"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!loading && !googleLoading}
                style={styles.input}
              />
              {isValidUniversityEmail && (
                <View style={styles.checkBadge}>
                  <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                    <Polyline points="20 6 9 17 4 12" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </View>
              )}
            </View>
            {showUniversityEmailWarning && (
              <Text style={styles.warningText}>⚠️ {universityEmailHint}</Text>
            )}
          </View>

          {/* Password */}
          <View>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
              <TouchableOpacity onPress={handleForgotPassword}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.inputWrap,
                focused === 'pass' && styles.inputWrapFocused,
              ]}
            >
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                <Rect x={3} y={11} width={18} height={11} rx={2} ry={2} stroke="#94A3B8" strokeWidth={2} />
                <Path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <TextInput
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocused('pass')}
                onBlur={() => setFocused(null)}
                placeholder="••••••••••"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPass}
                editable={!loading && !googleLoading}
                style={styles.input}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
                {showPass ? (
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                      stroke="#94A3B8"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <Line x1={1} y1={1} x2={23} y2={23} stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
                  </Svg>
                ) : (
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      stroke="#94A3B8"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <Circle cx={12} cy={12} r={3} stroke="#94A3B8" strokeWidth={2} />
                  </Svg>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign In */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleEmailLogin}
            disabled={loading || googleLoading}
          >
            <LinearGradient
              colors={['#4F46E5', '#8B5CF6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.signInBtn, (loading || googleLoading) && { opacity: 0.7 }]}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.signInText}>Sign In →</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialBtn}
              activeOpacity={0.7}
              onPress={handleGoogleLogin}
              disabled={loading || googleLoading}
            >
              {googleLoading ? (
                <ActivityIndicator color="#4F46E5" size="small" />
              ) : (
                <>
                  <Svg width={18} height={18} viewBox="0 0 24 24">
                    <Path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <Path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <Path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <Path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </Svg>
                  <Text style={styles.socialText}>Google</Text>
                </>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialBtn}
              activeOpacity={0.7}
              onPress={handleAppleLogin}
              disabled={loading || googleLoading}
            >
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="#1e293b">
                <Path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.2 1.28-2.18 3.81.03 3.02 2.65 4.03 2.68 4.04l-.05.17zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </Svg>
              <Text style={styles.socialText}>Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Create account */}
          <View style={styles.registerRow}>
            <Text style={styles.registerPrompt}>New to CampusConnect? </Text>
            <TouchableOpacity onPress={goToRegister}>
              <Text style={styles.registerLink}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  hero: {
    height: 220,
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  heroBlob: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.3,
  },
  heroBlobCyan: {
    backgroundColor: '#06B6D4',
    bottom: -60,
    left: -40,
  },
  heroBlobPurple: {
    backgroundColor: '#8B5CF6',
    top: -60,
    right: -40,
  },
  floatShape: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  floatShape1: {
    top: 32,
    right: 32,
    width: 80,
    height: 80,
    borderRadius: 16,
    transform: [{ rotate: '12deg' }],
  },
  floatShape2: {
    bottom: 48,
    left: 32,
    width: 48,
    height: 48,
    borderRadius: 12,
    transform: [{ rotate: '-6deg' }],
  },
  floatShape3: {
    top: 64,
    left: '33%',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  brandText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 20,
  },
  heroTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 28,
    lineHeight: 34,
  },
  heroSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    marginTop: 4,
  },
  form: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    gap: 16,
  },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '500',
  },
  label: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forgotText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '600',
  },
  inputWrap: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
  },
  inputWrapFocused: {
    borderColor: '#4F46E5',
    backgroundColor: '#EEF2FF',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1e293b',
  },
  checkBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningText: {
    color: '#f59e0b',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  eyeBtn: {
    marginLeft: 8,
  },
  signInBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  signInText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
    paddingHorizontal: 4,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 16,
  },
  socialText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 4,
  },
  registerPrompt: {
    color: '#64748B',
    fontSize: 14,
  },
  registerLink: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 14,
  },
})
