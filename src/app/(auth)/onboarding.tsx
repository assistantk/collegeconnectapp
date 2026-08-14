import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import Svg, { Polyline } from 'react-native-svg'
import { useRouter } from 'expo-router'

const { width, height } = Dimensions.get('window')

type Slide = {
  title: string
  sub: string
  img: string
  gradient: [string, string]
  accent: string
  emoji: string
}

const slides: Slide[] = [
  {
    title: 'Stay Updated\nWith Your Campus',
    sub: 'Real-time news, events, placements, and announcements — all tailored to your university.',
    img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=420&h=520&fit=crop',
    gradient: ['#4F46E5', '#6366f1'],
    accent: '#4F46E5',
    emoji: '🏛️',
  },
  {
    title: 'Meet Students\nWith Similar Interests',
    sub: 'Find your tribe — developers, designers, athletes, artists, researchers, and entrepreneurs.',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=420&h=520&fit=crop',
    gradient: ['#8B5CF6', '#a78bfa'],
    accent: '#8B5CF6',
    emoji: '🤝',
  },
  {
    title: 'Share Ideas,\nEvents & Memories',
    sub: 'Post stories, discuss in forums, discover clubs, and build a network that lasts beyond graduation.',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=420&h=520&fit=crop',
    gradient: ['#06B6D4', '#0891b2'],
    accent: '#06B6D4',
    emoji: '🚀',
  },
]

export default function OnboardingScreen() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const s = slides[step]

  // Change '/(auth)/login' to whichever route should follow onboarding.
  // The `as any` avoids Expo Router's typed-routes TS error if the route
  // isn't picked up yet — replace with the exact path once confirmed,
  // and you can remove `as any` after that.
  const handleDone = () => {
    router.replace('/login')
  }

  return (
    <View style={styles.container}>
      {/* Image area */}
      <View style={styles.imageArea}>
        <Image source={{ uri: s.img }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />

        {/* Bottom fade to background color */}
        <LinearGradient
          colors={['transparent', '#0F172A']}
          locations={[0.3, 1]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Color tint overlay */}
        <LinearGradient
          colors={s.gradient}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={[StyleSheet.absoluteFillObject, { opacity: 0.35 }]}
        />

        {/* Skip button */}
        <TouchableOpacity style={styles.skipBtn} onPress={handleDone}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        {/* Emoji badge */}
        <LinearGradient
          colors={s.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.emojiBadge}
        >
          <Text style={styles.emojiText}>{s.emoji}</Text>
        </LinearGradient>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{s.title}</Text>
          <Text style={styles.sub}>{s.sub}</Text>
        </View>

        {/* Dots */}
        <View style={styles.dotsRow}>
          {slides.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setStep(i)}>
              <View
                style={[
                  styles.dot,
                  {
                    width: i === step ? 32 : 8,
                    backgroundColor: i === step ? s.accent : 'rgba(255,255,255,0.2)',
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttonsRow}>
          {step > 0 && (
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => setStep(step - 1)}
              activeOpacity={0.7}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Polyline
                  points="15 18 9 12 15 6"
                  stroke="#94A3B8"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.nextBtnWrap}
            activeOpacity={0.85}
            onPress={() => (step < slides.length - 1 ? setStep(step + 1) : handleDone())}
          >
            <LinearGradient
              colors={s.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.nextBtn, { shadowColor: s.accent }]}
            >
              <Text style={styles.nextBtnText}>
                {step < slides.length - 1 ? 'Continue →' : 'Get Started 🚀'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#0F172A',
    overflow: 'hidden',
  },
  imageArea: {
    height: height * 0.55,
    width: '100%',
    position: 'relative',
  },
  skipBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  skipText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    fontWeight: '600',
  },
  emojiBadge: {
    position: 'absolute',
    bottom: 32,
    left: width / 2 - 32,
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  emojiText: {
    fontSize: 28,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 32,
    paddingBottom: 32,
  },
  title: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 12,
  },
  sub: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 21,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  backBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnWrap: {
    flex: 1,
  },
  nextBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  nextBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
})
