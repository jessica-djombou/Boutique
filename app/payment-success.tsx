import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Animated, TouchableOpacity,
  Dimensions, ScrollView, Share,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }      from '@/components/ui/Icon';
import { useCart }   from '@/store/CartContext';
import { useToast }  from '@/components/ui/Toast';
import { hapticSuccess, hapticLight } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const { width: W, height: H } = Dimensions.get('window');

// ── Numéro commande aléatoire ────────────────────────
const ORDER_NUM = `#SH${Math.floor(Math.random() * 90000) + 10000}`;
const ORDER_DATE = new Date().toLocaleDateString('fr-FR', {
  day: 'numeric', month: 'long', year: 'numeric',
});

// ══════════════════════════════════════════════════════
//  Confetti Particle
// ══════════════════════════════════════════════════════
const COLORS_CONFETTI = [
  '#FF2D78', '#3B5EF8', '#FFB800', '#34C759',
  '#FF9500', '#AF52DE', '#00C7BE', '#FF6B6B',
];

function ConfettiParticle({ delay }: { delay: number }) {
  const x       = useRef(new Animated.Value(Math.random() * W)).current;
  const y       = useRef(new Animated.Value(-30)).current;
  const rotate  = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const scaleX  = useRef(new Animated.Value(1)).current;

  const color  = COLORS_CONFETTI[Math.floor(Math.random() * COLORS_CONFETTI.length)];
  const size   = 6 + Math.random() * 8;
  const isRect = Math.random() > 0.5;

  useEffect(() => {
    const duration = 2200 + Math.random() * 1800;
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(y, {
          toValue: H * 0.75,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(x, {
          toValue: (Math.random() - 0.5) * 160 + parseFloat(JSON.stringify(x)),
          duration,
          useNativeDriver: true,
        }),
        Animated.loop(
          Animated.timing(rotate, {
            toValue: 1,
            duration: 600 + Math.random() * 400,
            useNativeDriver: true,
          })
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(scaleX, { toValue: 0.2, duration: 300, useNativeDriver: true }),
            Animated.timing(scaleX, { toValue: 1,   duration: 300, useNativeDriver: true }),
          ])
        ),
        Animated.sequence([
          Animated.delay(duration * 0.7),
          Animated.timing(opacity, {
            toValue: 0, duration: duration * 0.3, useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start();
  }, []);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: isRect ? size : size * 0.7,
        height: isRect ? size * 0.4 : size,
        backgroundColor: color,
        borderRadius: isRect ? 2 : size / 2,
        opacity,
        transform: [
          { translateX: x },
          { translateY: y },
          { rotate: spin },
          { scaleX },
        ],
      }}
    />
  );
}

function ConfettiExplosion({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: 55 }).map((_, i) => (
        <ConfettiParticle key={i} delay={i * 35} />
      ))}
    </View>
  );
}

// ══════════════════════════════════════════════════════
//  Check SVG animé
// ══════════════════════════════════════════════════════
function AnimatedCheck({ visible }: { visible: boolean }) {
  const outerScale  = useRef(new Animated.Value(0)).current;
  const innerScale  = useRef(new Animated.Value(0)).current;
  const checkScale  = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const glowScale   = useRef(new Animated.Value(0.6)).current;
  const pulseAnim   = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!visible) return;

    // Séquence d'animation
    Animated.sequence([
      // 1. Cercle extérieur apparaît
      Animated.spring(outerScale, {
        toValue: 1, tension: 50, friction: 6, useNativeDriver: true,
      }),
      // 2. Cercle intérieur bounce
      Animated.spring(innerScale, {
        toValue: 1, tension: 70, friction: 5, useNativeDriver: true,
      }),
      // 3. Check apparaît
      Animated.parallel([
        Animated.spring(checkScale, {
          toValue: 1, tension: 80, friction: 4, useNativeDriver: true,
        }),
        Animated.timing(checkOpacity, {
          toValue: 1, duration: 200, useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      // Glow pulse infini
      Animated.parallel([
        Animated.timing(glowOpacity, {
          toValue: 0.5, duration: 400, useNativeDriver: true,
        }),
        Animated.spring(glowScale, {
          toValue: 1.25, tension: 30, friction: 6, useNativeDriver: true,
        }),
      ]).start(() => {
        Animated.loop(
          Animated.sequence([
            Animated.parallel([
              Animated.timing(glowOpacity, {
                toValue: 0.15, duration: 1200, useNativeDriver: true,
              }),
              Animated.spring(glowScale, {
                toValue: 1.5, tension: 20, friction: 8, useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(glowOpacity, {
                toValue: 0.4, duration: 1200, useNativeDriver: true,
              }),
              Animated.spring(glowScale, {
                toValue: 1.2, tension: 20, friction: 8, useNativeDriver: true,
              }),
            ]),
          ])
        ).start();
      });

      // Pulse doux continu
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.06, duration: 900, useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1, duration: 900, useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, [visible]);

  return (
    <View style={checkStyles.wrap}>
      {/* Glow */}
      <Animated.View
        style={[
          checkStyles.glow,
          {
            opacity: glowOpacity,
            transform: [{ scale: glowScale }],
          },
        ]}
      />
      {/* Anneau extérieur */}
      <Animated.View
        style={[
          checkStyles.outer,
          { transform: [{ scale: outerScale }, { scale: pulseAnim }] },
        ]}
      >
        {/* Cercle vert */}
        <Animated.View
          style={[
            checkStyles.inner,
            { transform: [{ scale: innerScale }] },
          ]}
        >
          {/* Checkmark */}
          <Animated.View
            style={{
              opacity: checkOpacity,
              transform: [{ scale: checkScale }],
            }}
          >
            <Icon
              family="ion"
              name="checkmark"
              size={50}
              color={Colors.white}
            />
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const checkStyles = StyleSheet.create({
  wrap:  { alignItems: 'center', justifyContent: 'center', height: 140, marginBottom: 8 },
  glow:  { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: Colors.success },
  outer: { width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.success + '28', alignItems: 'center', justifyContent: 'center' },
  inner: { width: 90, height: 90, borderRadius: 45, backgroundColor: Colors.success, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.success, shadowOpacity: 0.5, shadowOffset: { width: 0, height: 8 }, shadowRadius: 20, elevation: 10 },
});

// ══════════════════════════════════════════════════════
//  Écran Principal
// ══════════════════════════════════════════════════════
export default function PaymentSuccessScreen() {
  const { total, clearCart } = useCart();
  const toast = useToast();

  const [confettiOn, setConfettiOn] = useState(false);
  const [checkOn,    setCheckOn]    = useState(false);

  // Animations des éléments
  const titleAnim    = useRef(new Animated.Value(30)).current;
  const titleFade    = useRef(new Animated.Value(0)).current;
  const cardAnim     = useRef(new Animated.Value(40)).current;
  const cardFade     = useRef(new Animated.Value(0)).current;
  const stepsAnim    = useRef(new Animated.Value(40)).current;
  const stepsFade    = useRef(new Animated.Value(0)).current;
  const btn1Anim     = useRef(new Animated.Value(30)).current;
  const btn1Fade     = useRef(new Animated.Value(0)).current;
  const btn2Anim     = useRef(new Animated.Value(20)).current;
  const btn2Fade     = useRef(new Animated.Value(0)).current;

  // Press animations pour les boutons
  const trackScale  = useRef(new Animated.Value(1)).current;
  const shareScale  = useRef(new Animated.Value(1)).current;
  const shopScale   = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Vider le panier
    clearCart();
    hapticSuccess();

    // Lancer confettis immédiatement
    setConfettiOn(true);

    // Séquence complète
    setTimeout(() => setCheckOn(true), 200);

    Animated.stagger(120, [
      // Titre
      Animated.parallel([
        Animated.spring(titleAnim, { toValue: 0, tension: 60, friction: 8, delay: 600, useNativeDriver: true }),
        Animated.timing(titleFade, { toValue: 1, duration: 400, delay: 600, useNativeDriver: true }),
      ]),
      // Carte commande
      Animated.parallel([
        Animated.spring(cardAnim, { toValue: 0, tension: 50, friction: 8, delay: 900, useNativeDriver: true }),
        Animated.timing(cardFade, { toValue: 1, duration: 400, delay: 900, useNativeDriver: true }),
      ]),
      // Étapes livraison
      Animated.parallel([
        Animated.spring(stepsAnim, { toValue: 0, tension: 50, friction: 8, delay: 1100, useNativeDriver: true }),
        Animated.timing(stepsFade, { toValue: 1, duration: 400, delay: 1100, useNativeDriver: true }),
      ]),
      // Bouton Track
      Animated.parallel([
        Animated.spring(btn1Anim, { toValue: 0, tension: 60, friction: 7, delay: 1300, useNativeDriver: true }),
        Animated.timing(btn1Fade, { toValue: 1, duration: 350, delay: 1300, useNativeDriver: true }),
      ]),
      // Boutons secondaires
      Animated.parallel([
        Animated.spring(btn2Anim, { toValue: 0, tension: 60, friction: 8, delay: 1450, useNativeDriver: true }),
        Animated.timing(btn2Fade, { toValue: 1, duration: 350, delay: 1450, useNativeDriver: true }),
      ]),
    ]).start();

    // Arrêter confettis après 4s
    setTimeout(() => setConfettiOn(false), 4000);
  }, []);

  // ── Press handlers ──
  const animPress = (anim: Animated.Value, cb: () => void) => {
    Animated.sequence([
      Animated.spring(anim, { toValue: 0.95, useNativeDriver: true }),
      Animated.spring(anim, { toValue: 1,    useNativeDriver: true }),
    ]).start(cb);
  };

  const handleTrack = () => {
    animPress(trackScale, () => {
      hapticLight();
      router.push('/order-status');
    });
  };

  const handleShare = async () => {
    animPress(shareScale, async () => {
      hapticLight();
      await Share.share({
        title: 'Ma commande Shoppe',
        message: `🎉 Je viens de passer une commande sur Shoppe !\n\nCommande ${ORDER_NUM}\nMontant : $${(total + 5.99).toFixed(2)}\n\nDécouvre Shoppe : https://shoppe.app`,
      });
    });
  };

  const handleShop = () => {
    animPress(shopScale, () => {
      hapticLight();
      router.replace('/(tabs)');
    });
  };

  const handleRewards = () => {
    hapticLight();
    toast.success('Points ajoutés ! 🏆', '+150 points de fidélité crédités');
  };

  const STEPS = [
    { icon: 'checkmark-circle', family: 'ion',  label: 'Commande confirmée', time: "Maintenant",  done: true  },
    { icon: 'package-variant',  family: 'mci',  label: 'Préparation',        time: 'Dans 2h',     done: false },
    { icon: 'truck-outline',    family: 'mci',  label: 'En livraison',        time: 'Dans 1-2 j',  done: false },
    { icon: 'home-outline',     family: 'mci',  label: 'Livré',              time: 'Dans 3-5 j',  done: false },
  ];

  return (
    <View style={styles.container}>
      {/* Confettis */}
      <ConfettiExplosion active={confettiOn} />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >

          {/* ── Check animé ── */}
          <AnimatedCheck visible={checkOn} />

          {/* ── Titre ── */}
          <Animated.View
            style={[
              styles.titleWrap,
              {
                opacity: titleFade,
                transform: [{ translateY: titleAnim }],
              },
            ]}
          >
            <Text style={styles.title}>Paiement réussi !</Text>
            <Text style={styles.sub}>
              Ta commande a été passée avec succès 🎉
            </Text>
          </Animated.View>

          {/* ── Carte commande ── */}
          <Animated.View
            style={[
              styles.orderCard,
              {
                opacity: cardFade,
                transform: [{ translateY: cardAnim }],
              },
            ]}
          >
            {/* Header carte */}
            <LinearGradient
              colors={[Colors.primary, '#6B8EFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cardHeader}
            >
              <Icon family="mci" name="receipt" size={18} color="rgba(255,255,255,0.8)" />
              <Text style={styles.cardHeaderText}>Récapitulatif de commande</Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Confirmé</Text>
              </View>
            </LinearGradient>

            {/* Corps carte */}
            <View style={styles.cardBody}>
              {/* Numéro */}
              <View style={styles.cardRow}>
                <View style={styles.cardRowLeft}>
                  <View style={[styles.rowIcon, { backgroundColor: Colors.primaryLight }]}>
                    <Icon family="ion" name="receipt-outline" size={16} color={Colors.primary} />
                  </View>
                  <Text style={styles.cardLabel}>Numéro de commande</Text>
                </View>
                <Text style={styles.cardValue}>{ORDER_NUM}</Text>
              </View>

              <View style={styles.separator} />

              {/* Date */}
              <View style={styles.cardRow}>
                <View style={styles.cardRowLeft}>
                  <View style={[styles.rowIcon, { backgroundColor: '#FFF8EC' }]}>
                    <Icon family="ion" name="calendar-outline" size={16} color="#FF9500" />
                  </View>
                  <Text style={styles.cardLabel}>Date</Text>
                </View>
                <Text style={styles.cardValue}>{ORDER_DATE}</Text>
              </View>

              <View style={styles.separator} />

              {/* Livraison */}
              <View style={styles.cardRow}>
                <View style={styles.cardRowLeft}>
                  <View style={[styles.rowIcon, { backgroundColor: Colors.success + '18' }]}>
                    <Icon family="mci" name="truck-fast-outline" size={16} color={Colors.success} />
                  </View>
                  <Text style={styles.cardLabel}>Livraison estimée</Text>
                </View>
                <Text style={styles.cardValue}>3-5 jours ouvrés</Text>
              </View>

              <View style={styles.separator} />

              {/* Méthode paiement */}
              <View style={styles.cardRow}>
                <View style={styles.cardRowLeft}>
                  <View style={[styles.rowIcon, { backgroundColor: '#F0F0FF' }]}>
                    <Icon family="ion" name="card-outline" size={16} color={Colors.primary} />
                  </View>
                  <Text style={styles.cardLabel}>Méthode de paiement</Text>
                </View>
                <View style={styles.payMethod}>
                  <Text style={styles.cardValue}>Visa ···· 4242</Text>
                </View>
              </View>

              <View style={styles.separator} />

              {/* Montant total */}
              <View style={[styles.cardRow, styles.totalRow]}>
                <View style={styles.cardRowLeft}>
                  <View style={[styles.rowIcon, { backgroundColor: Colors.success + '18' }]}>
                    <Icon family="mci" name="cash-check" size={16} color={Colors.success} />
                  </View>
                  <Text style={[styles.cardLabel, styles.totalLabel]}>
                    Montant payé
                  </Text>
                </View>
                <Text style={styles.totalAmount}>
                  ${(total + 5.99).toFixed(2)}
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* ── Timeline de livraison ── */}
          <Animated.View
            style={[
              styles.stepsCard,
              {
                opacity: stepsFade,
                transform: [{ translateY: stepsAnim }],
              },
            ]}
          >
            <Text style={styles.stepsTitle}>📦 Suivi de livraison</Text>
            {STEPS.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                {/* Ligne verticale */}
                <View style={styles.stepLine}>
                  <View
                    style={[
                      styles.stepDot,
                      step.done
                        ? styles.stepDotDone
                        : i === 1
                        ? styles.stepDotNext
                        : styles.stepDotPending,
                    ]}
                  >
                    {step.done ? (
                      <Icon family="ion" name="checkmark" size={12} color={Colors.white} />
                    ) : i === 1 ? (
                      <View style={styles.stepDotInner} />
                    ) : null}
                  </View>
                  {i < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.stepConnector,
                        step.done && styles.stepConnectorDone,
                      ]}
                    />
                  )}
                </View>
                {/* Contenu */}
                <View style={styles.stepContent}>
                  <View style={styles.stepTop}>
                    <Icon
                      family={step.family as any}
                      name={step.icon}
                      size={16}
                      color={
                        step.done
                          ? Colors.success
                          : i === 1
                          ? Colors.primary
                          : Colors.mediumGray
                      }
                    />
                    <Text
                      style={[
                        styles.stepLabel,
                        step.done && styles.stepLabelDone,
                        i === 1 && styles.stepLabelNext,
                      ]}
                    >
                      {step.label}
                    </Text>
                  </View>
                  <Text style={styles.stepTime}>{step.time}</Text>
                </View>
              </View>
            ))}
          </Animated.View>

          {/* ── Points de fidélité ── */}
          <Animated.View
            style={{
              opacity: btn1Fade,
              transform: [{ translateY: btn1Anim }],
            }}
          >
            <TouchableOpacity
              style={styles.rewardsCard}
              onPress={handleRewards}
              activeOpacity={0.88}
            >
              <LinearGradient
                colors={['#FFB800', '#FF9500']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.rewardsGrad}
              >
                <Icon family="mci" name="crown" size={26} color={Colors.white} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.rewardsTitle}>
                    +150 points gagnés ! 🏆
                  </Text>
                  <Text style={styles.rewardsSub}>
                    Total : 2000 pts — Niveau Platinum débloqué !
                  </Text>
                </View>
                <Icon family="ion" name="chevron-forward" size={18} color={Colors.white} />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* ── Boutons principaux ── */}
          <Animated.View
            style={[
              styles.btnsWrap,
              {
                opacity: btn1Fade,
                transform: [{ translateY: btn1Anim }],
              },
            ]}
          >
            {/* Track My Order */}
            <Animated.View style={{ transform: [{ scale: trackScale }] }}>
              <TouchableOpacity
                style={styles.trackBtn}
                onPress={handleTrack}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={[Colors.primary, '#6B8EFF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.trackGrad}
                >
                  <Icon family="mci" name="truck-fast-outline" size={20} color={Colors.white} />
                  <Text style={styles.trackText}>Suivre ma commande</Text>
                  <View style={styles.trackArrow}>
                    <Icon family="ion" name="arrow-forward" size={16} color={Colors.primary} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            {/* Partager */}
            <Animated.View style={{ transform: [{ scale: shareScale }] }}>
              <TouchableOpacity
                style={styles.shareBtn}
                onPress={handleShare}
                activeOpacity={0.88}
              >
                <Icon family="feather" name="share-2" size={18} color={Colors.primary} />
                <Text style={styles.shareBtnText}>Partager ma commande</Text>
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>

          {/* ── Boutons secondaires ── */}
          <Animated.View
            style={[
              styles.secondaryBtns,
              {
                opacity: btn2Fade,
                transform: [{ translateY: btn2Anim }],
              },
            ]}
          >
            {/* Écrire un avis */}
            <TouchableOpacity
              style={styles.secBtn}
              onPress={() => { hapticLight(); router.push('/write-review'); }}
            >
              <Icon family="fa5" name="star" size={16} color="#FFB800" />
              <Text style={styles.secBtnText}>Laisser un avis</Text>
            </TouchableOpacity>

            {/* Continuer les achats */}
            <Animated.View style={{ transform: [{ scale: shopScale }] }}>
              <TouchableOpacity
                onPress={handleShop}
                style={styles.continueBtn}
              >
                <Text style={styles.continueBtnText}>Continuer mes achats</Text>
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>

          <View style={{ height: 32 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// ══════════════════════════════════════════════════════
//  STYLES
// ══════════════════════════════════════════════════════
const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.white },
  scroll:       { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40 },

  // ── Titre ──
  titleWrap:    { alignItems: 'center', marginBottom: 24 },
  title:        { fontFamily: Fonts.bold, fontSize: 28, color: Colors.black, textAlign: 'center', letterSpacing: -0.5 },
  sub:          { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 22 },

  // ── Carte commande ──
  orderCard:    { borderRadius: 24, overflow: 'hidden', marginBottom: 16, shadowColor: Colors.primary, shadowOpacity: 0.12, shadowOffset: { width: 0, height: 8 }, shadowRadius: 20, elevation: 6 },
  cardHeader:   { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 14 },
  cardHeaderText: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white, flex: 1 },
  statusBadge:  { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusDot:    { width: 6, height: 6, borderRadius: 3, backgroundColor: '#90EE90' },
  statusText:   { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  cardBody:     { backgroundColor: Colors.white, paddingHorizontal: 20, paddingVertical: 8 },
  cardRow:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  cardRowLeft:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon:      { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  cardLabel:    { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  cardValue:    { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  separator:    { height: 1, backgroundColor: Colors.lightGray },
  totalRow:     { marginTop: 4 },
  totalLabel:   { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  totalAmount:  { fontFamily: Fonts.bold, fontSize: 22, color: Colors.success },
  payMethod:    { flexDirection: 'row', alignItems: 'center', gap: 6 },

  // ── Timeline livraison ──
  stepsCard:    { backgroundColor: Colors.lightGray, borderRadius: 20, padding: 18, marginBottom: 16 },
  stepsTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 16 },
  stepRow:      { flexDirection: 'row', gap: 16, minHeight: 60 },
  stepLine:     { alignItems: 'center', width: 28 },
  stepDot:      { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  stepDotDone:  { backgroundColor: Colors.success },
  stepDotNext:  { backgroundColor: Colors.primary },
  stepDotPending:{ backgroundColor: Colors.border, borderWidth: 2, borderColor: Colors.mediumGray },
  stepDotInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  stepConnector:{ flex: 1, width: 2, backgroundColor: Colors.border, marginVertical: 3 },
  stepConnectorDone: { backgroundColor: Colors.success },
  stepContent:  { flex: 1, paddingTop: 4, paddingBottom: 12 },
  stepTop:      { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepLabel:    { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  stepLabelDone:{ color: Colors.success, fontFamily: Fonts.bold },
  stepLabelNext:{ color: Colors.primary, fontFamily: Fonts.bold },
  stepTime:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 3, marginLeft: 24 },

  // ── Récompenses ──
  rewardsCard:  { borderRadius: 18, overflow: 'hidden', marginBottom: 16, shadowColor: '#FF9500', shadowOpacity: 0.25, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 5 },
  rewardsGrad:  { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  rewardsTitle: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
  rewardsSub:   { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 2 },

  // ── Boutons principaux ──
  btnsWrap:     { gap: 12, marginBottom: 12 },
  trackBtn:     { borderRadius: 20, overflow: 'hidden', shadowColor: Colors.primary, shadowOpacity: 0.35, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 8 },
  trackGrad:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 60, paddingHorizontal: 24 },
  trackText:    { fontFamily: Fonts.bold, fontSize: 17, color: Colors.white, flex: 1, textAlign: 'center' },
  trackArrow:   { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  shareBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 56, borderRadius: 20, borderWidth: 2, borderColor: Colors.primaryLight, backgroundColor: Colors.white },
  shareBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.primary },

  // ── Boutons secondaires ──
  secondaryBtns:{ gap: 12 },
  secBtn:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 52, borderRadius: 18, backgroundColor: '#FFFBEC', borderWidth: 1.5, borderColor: '#FFB800' },
  secBtnText:   { fontFamily: Fonts.bold, fontSize: 15, color: '#FFB800' },
  continueBtn:  { alignItems: 'center', paddingVertical: 14 },
  continueBtnText: { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.gray, textDecorationLine: 'underline' },
});