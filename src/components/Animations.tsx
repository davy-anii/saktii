import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS } from '@constants/theme';

const { width, height } = Dimensions.get('window');

export const SOSRipple: React.FC<{ active: boolean }> = ({ active }) => {
  const scale1 = useSharedValue(0);
  const scale2 = useSharedValue(0);
  const scale3 = useSharedValue(0);
  const opacity1 = useSharedValue(0.7);
  const opacity2 = useSharedValue(0.7);
  const opacity3 = useSharedValue(0.7);

  useEffect(() => {
    if (active) {
      scale1.value = withRepeat(
        withTiming(4, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      opacity1.value = withRepeat(
        withSequence(
          withTiming(0.7, { duration: 0 }),
          withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) })
        ),
        -1,
        false
      );

      scale2.value = withRepeat(
        withTiming(4, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      opacity2.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 666 }),
          withTiming(0.7, { duration: 0 }),
          withTiming(0, { duration: 1334, easing: Easing.out(Easing.ease) })
        ),
        -1,
        false
      );

      scale3.value = withRepeat(
        withTiming(4, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      opacity3.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 1332 }),
          withTiming(0.7, { duration: 0 }),
          withTiming(0, { duration: 668, easing: Easing.out(Easing.ease) })
        ),
        -1,
        false
      );
    } else {
      scale1.value = 0;
      scale2.value = 0;
      scale3.value = 0;
      opacity1.value = 0;
      opacity2.value = 0;
      opacity3.value = 0;
    }
  }, [active]);

  const rippleStyle1 = useAnimatedStyle(() => ({
    transform: [{ scale: scale1.value }],
    opacity: opacity1.value,
  }));

  const rippleStyle2 = useAnimatedStyle(() => ({
    transform: [{ scale: scale2.value }],
    opacity: opacity2.value,
  }));

  const rippleStyle3 = useAnimatedStyle(() => ({
    transform: [{ scale: scale3.value }],
    opacity: opacity3.value,
  }));

  if (!active) return null;

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.ripple, rippleStyle1]} />
      <Animated.View style={[styles.ripple, rippleStyle2]} />
      <Animated.View style={[styles.ripple, rippleStyle3]} />
    </View>
  );
};

export const PulseAnimation: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withSpring(1.05, { damping: 2, stiffness: 100 }),
        withSpring(1, { damping: 2, stiffness: 100 })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

export const LoadingSpinner: React.FC = () => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 1000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.loadingContainer}>
      <Animated.View style={[styles.spinner, animatedStyle]}>
        <LinearGradient
          colors={GRADIENTS.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.spinnerInner}
        />
      </Animated.View>
    </View>
  );
};

export const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    setTimeout(() => {
      opacity.value = withTiming(1, { duration: 500 });
      translateY.value = withSpring(0);
    }, delay);
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  ripple: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.sosRed,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  spinnerInner: {
    flex: 1,
  },
});
