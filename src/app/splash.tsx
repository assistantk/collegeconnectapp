import React, { useEffect, useRef, useState } from 'react'
import { View, Text, StyleSheet, Animated, Easing } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Path } from 'react-native-svg'
import { useRouter } from 'expo-router'

type Phase = 'logo' | 'tagline' | 'out'

export default function SplashScreen() {
  const router = useRouter()
  const [phase, setPhase] = useState<Phase>('logo')

  // Overall container fade/scale for the "out" phase
  const containerOpacity = useRef(new Animated.Value(1)).current
  const containerScale = useRef(new Animated.Value(1)).current

  // Logo mount animation
  const logoOpacity = useRef(new Animated.Value(0)).current
  const logoScale = useRef(new Animated.Value(0.9)).current

  // Wordmark animation (depends on phase !== 'logo')
  const wordmarkOpacity = useRef(new Animated.Value(0)).current
  const wordmarkTranslateY = useRef(new Animated.Value(16)).current

  // Dots animation
  const dotsOpacity = useRef(new Animated.Value(0)).current
  const dot1 = useRef(new Animated.Value(0)).current
  const dot2 = useRef(new Animated.Value(0)).current
  const dot3 = useRef(new Animated.Value(0)).current

  // Glow ring pulse (ping-like)
  const glowScale = useRef(new Animated.Value(1)).current
  const glowOpacity = useRef(new Animated.Value(0.2)).current

  // Background orb pulses
  const orb1 = useRef(new Animated.Value(0.2)).current
  const orb2 = useRef(new Animated.Value(0.15)).current
  const orb3 = useRef(new Animated.Value(0.1)).current

  useEffect(() => {
    // Logo entrance
    Animated.parallel([
      Animated.timing(logoOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(logoScale, { toValue: 1, duration: 500, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start()

    // Glow ring - looping ping animation
    const glowLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(glowScale, { toValue: 1.6, duration: 2000, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(glowScale, { toValue: 1, duration: 0, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(glowOpacity, { toValue: 0, duration: 2000, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(glowOpacity, { toValue: 0.2, duration: 0, useNativeDriver: true }),
        ]),
      ])
    )
    glowLoop.start()

    // Background orb pulses (looping)
    const pulse = (val: Animated.Value, base: number, duration: number, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(val, { toValue: base * 0.4, duration: duration / 2, delay, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(val, { toValue: base, duration: duration / 2, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ])
      )
    const orb1Loop = pulse(orb1, 0.2, 3000)
    const orb2Loop = pulse(orb2, 0.15, 4000, 1000)
    const orb3Loop = pulse(orb3, 0.1, 3500)
    orb1Loop.start()
    orb2Loop.start()
    orb3Loop.start()

    // Phase timers matching original: tagline at 900ms, out at 2400ms, onDone at 2900ms
    const t1 = setTimeout(() => setPhase('tagline'), 900)
    const t2 = setTimeout(() => setPhase('out'), 2400)
    const t3 = setTimeout(() => router.replace('/onboarding'), 2900)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      glowLoop.stop()
      orb1Loop.stop()
      orb2Loop.stop()
      orb3Loop.stop()
    }
  }, [glowOpacity, glowScale, logoOpacity, logoScale, orb1, orb2, orb3, router])

  // React to phase changes
  useEffect(() => {
    if (phase === 'tagline') {
      // Wordmark fades/slides in after a 300ms delay
      Animated.parallel([
        Animated.timing(wordmarkOpacity, { toValue: 1, duration: 500, delay: 300, useNativeDriver: true }),
        Animated.timing(wordmarkTranslateY, { toValue: 0, duration: 500, delay: 300, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      ]).start()

      // Dots fade in after 500ms delay, then start bouncing
      Animated.timing(dotsOpacity, { toValue: 1, duration: 500, delay: 500, useNativeDriver: true }).start(() => {
        startBounce(dot1, 0)
        startBounce(dot2, 150)
        startBounce(dot3, 300)
      })
    }

    if (phase === 'out') {
      Animated.parallel([
        Animated.timing(containerOpacity, { toValue: 0, duration: 700, useNativeDriver: true }),
        Animated.timing(containerScale, { toValue: 0.9, duration: 700, useNativeDriver: true }),
      ]).start()
    }
  }, [
    containerOpacity,
    containerScale,
    dot1,
    dot2,
    dot3,
    dotsOpacity,
    phase,
    wordmarkOpacity,
    wordmarkTranslateY,
  ])

  const startBounce = (val: Animated.Value, delay: number) => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(val, { toValue: -6, duration: 500, delay, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(val, { toValue: 0, duration: 500, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      ])
    ).start()
  }

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: containerOpacity, transform: [{ scale: containerScale }] },
      ]}
    >
      <LinearGradient
        colors={['#0F172A', '#1e1b4b', '#0F172A']}
        locations={[0, 0.45, 1]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated background orbs */}
      <Animated.View style={[styles.orb, styles.orb1, { opacity: orb1 }]} />
      <Animated.View style={[styles.orb, styles.orb2, { opacity: orb2 }]} />
      <Animated.View style={[styles.orb, styles.orb3, { opacity: orb3 }]} />

      {/* Grid lines (simple approximation using a repeated overlay) */}
      <View style={styles.gridOverlay} pointerEvents="none" />

      <View style={styles.content}>
        {/* Logo mark */}
        <Animated.View
          style={[
            styles.logoWrap,
            { opacity: logoOpacity, transform: [{ scale: logoScale }] },
          ]}
        >
          <View style={styles.logoBox}>
            <Svg width={52} height={52} viewBox="0 0 52 52" fill="none">
              <Path
                d="M8 26C8 17.163 15.163 10 24 10h4C36.837 10 44 17.163 44 26s-7.163 16-16 16h-4C15.163 42 8 34.837 8 26z"
                fill="white"
                opacity={0.15}
              />
              <Path d="M18 26a8 8 0 1 1 16 0 8 8 0 0 1-16 0z" fill="white" />
              <Path
                d="M36 14c0 0 4 3 4 8"
                stroke="white"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.6}
              />
              <Path
                d="M16 38c0 0-4-3-4-8"
                stroke="white"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.6}
              />
            </Svg>
          </View>

          {/* Glow ring */}
          <Animated.View
            style={[
              styles.glowRing,
              {
                opacity: glowOpacity,
                transform: [{ scale: glowScale }],
              },
            ]}
          />
        </Animated.View>

        {/* Wordmark */}
        <Animated.View
          style={{
            opacity: wordmarkOpacity,
            transform: [{ translateY: wordmarkTranslateY }],
            alignItems: 'center',
          }}
        >
          <View style={styles.wordmarkRow}>
            <Text style={styles.wordmarkWhite}>Campus</Text>
            <Text style={styles.wordmarkCyan}>Connect</Text>
          </View>
          <Text style={styles.tagline}>Connect · Discover · Grow</Text>
        </Animated.View>

        {/* Loading dots */}
        <Animated.View style={[styles.dotsRow, { opacity: dotsOpacity }]}>
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
        </Animated.View>
      </View>

      {/* Bottom text */}
      <Text style={styles.bottomText}>EXCLUSIVE · VERIFIED · SECURE</Text>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#0F172A',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orb1: {
    width: 320,
    height: 320,
    backgroundColor: '#4F46E5',
    top: '5%',
    left: '-20%',
  },
  orb2: {
    width: 256,
    height: 256,
    backgroundColor: '#8B5CF6',
    bottom: '10%',
    right: '-15%',
  },
  orb3: {
    width: 192,
    height: 192,
    backgroundColor: '#06B6D4',
    top: '40%',
    right: '5%',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03,
    backgroundColor: 'transparent',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ffffff',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  glowRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: '#8B5CF6',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  wordmarkWhite: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 34,
    letterSpacing: -0.5,
  },
  wordmarkCyan: {
    color: '#06B6D4',
    fontWeight: '900',
    fontSize: 34,
    letterSpacing: -0.5,
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 3,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 40,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#818CF8',
  },
  bottomText: {
    position: 'absolute',
    bottom: 48,
    color: '#475569',
    fontSize: 11,
    letterSpacing: 2.5,
    fontWeight: '500',
  },
})
