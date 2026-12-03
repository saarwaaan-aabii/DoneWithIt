import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Optional extension: platform-specific files (PlatformLab.ios.tsx /
// PlatformLab.android.tsx) would let Metro pick a whole component per
// platform. That keeps each file simple when the differences are large, but
// duplicates the shared markup and spreads one screen across several files;
// Platform.select keeps the small style differences side by side here.

function collectionGuidance(os: typeof Platform.OS): string {
  if (os === 'ios') return 'iOS: add the pickup time to Calendar so you get a reminder.';
  if (os === 'android') return 'Android: pin the seller address in Maps before you leave.';
  return 'Other platform: note the seller address and pickup time before you leave.';
}

export default function PlatformLab() {
  // The provided preview header already handles the top inset, and App.tsx
  // already has the single SafeAreaProvider, so only left/right/bottom here.
  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.title}>DoneWithIt - local collection</Text>
        <Text style={styles.body}>Contact the seller before collecting your chair.</Text>
        <Text style={styles.body}>Platform: {Platform.OS}</Text>
        <Text style={styles.body}>{collectionGuidance(Platform.OS)}</Text>
      </View>
    </SafeAreaView>
  );
}

const fontFamily = Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' });

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#efe8dc', padding: 16 },
  panel: {
    padding: 24,
    gap: 16,
    backgroundColor: 'white',
    ...Platform.select({
      ios: { borderRadius: 16, borderWidth: 1, borderColor: '#c7c7cc' },
      android: { borderRadius: 4, borderWidth: 2, borderColor: '#00897b' },
      default: { borderRadius: 8, borderWidth: 1, borderColor: '#8a8a8a' },
    }),
  },
  title: { fontSize: 22, fontWeight: '600', fontFamily },
  body: { fontSize: 16, lineHeight: 22, fontFamily },
});
