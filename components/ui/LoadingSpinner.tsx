import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

interface LoadingSpinnerProps {
  message?: string;
  color?: string;
  size?: 'small' | 'large';
  showGradient?: boolean;
  compact?: boolean;
}

export class LoadingSpinner extends React.Component<LoadingSpinnerProps> {
  render() {
    const { message = 'Loading…', color = '#6D28D9', size = 'large', showGradient = false, compact = false } = this.props;

    if (showGradient) {
      return (
        <View style={styles.container}>
          <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradientContainer}>
            <View style={styles.spinnerContainer}>
              <ActivityIndicator size={size} color="white" />
              <Text style={styles.gradientText}>{message}</Text>
            </View>
          </LinearGradient>
        </View>
      );
    }

    return (
      <View style={[styles.container, compact && styles.compactContainer]}>
        <View style={[styles.spinnerContainer, compact && styles.compactSpinner]}>
          <ActivityIndicator size={compact ? 'small' : size} color={color} />
          {!compact && <Text style={[styles.text, { color }]}>{message}</Text>}
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  compactContainer: { backgroundColor: 'transparent', flex: 0 },
  gradientContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' },
  spinnerContainer: { alignItems: 'center', padding: 24 },
  compactSpinner: { padding: 0 },
  text: { marginTop: 16, fontSize: 16, fontWeight: '500' },
  gradientText: { marginTop: 16, fontSize: 16, fontWeight: '500', color: 'white' },
});

export default LoadingSpinner;
