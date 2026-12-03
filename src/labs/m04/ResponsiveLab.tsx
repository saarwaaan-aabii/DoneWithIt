import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

// Optional extension: instead of Math.min/Math.max in JS, the bound could be
// expressed in styles with height: '35%' plus minHeight: 120 / maxHeight: 280.
// Trade-off: a percentage height resolves against the parent, not the window,
// and inside a ScrollView the content has no fixed height, so it would not
// track the window reliably; the JS clamp is explicit and easy to read out.
export default function ResponsiveLab() {
  // Live application-window size in dp; re-renders on rotation or resize.
  const { width, height } = useWindowDimensions();
  // Side by side only for wide (>= 600 dp, inclusive) AND landscape-shaped windows.
  const sideBySide = width >= 600 && width > height;
  // 35% of the window height, clamped to the 120–280 dp range.
  const imageHeight = Math.min(280, Math.max(120, height * 0.35));
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Window: {Math.round(width)} x {Math.round(height)} dp</Text>
      <Text>Layout: {sideBySide ? 'side by side' : 'stacked'}</Text>
      <View style={[styles.preview, sideBySide && styles.row]}>
        <Image source={sampleProduct.image} resizeMode="contain" accessibilityLabel="Blue reading chair"
          style={[styles.image, { height: imageHeight }, sideBySide && styles.half]} />
        <View style={styles.copy}>
          <Text style={styles.title}>{sampleProduct.name}</Text>
          <Text>{sampleProduct.price}</Text>
          <Text>{sampleProduct.description}</Text>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 24, gap: 12 },
  preview: { gap: 16 },
  image: { width: '100%' },
  copy: { gap: 8, flex: 1 },
  title: { fontSize: 22, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center' },
  half: { width: '45%' },
});
