import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { COLORS, GRADIENTS } from '@constants/theme';

interface SOSButtonProps {
  onEmergencyActivated?: () => void;
  isEmergencyMode?: boolean;
}

export const SOSButton = ({ onEmergencyActivated, isEmergencyMode = false }: SOSButtonProps) => {
  const [isPressed, setIsPressed] = React.useState(false);
  const [pressProgress, setPressProgress] = React.useState(0);