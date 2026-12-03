import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';
const categories = ['Chairs', 'Lighting', 'Books', 'Kitchen', 'Clothing', 'Games'];

export default function AdvancedFlexboxLab() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>1. Wrap category chips into multiple rows</Text>
      <View style={[styles.stage, styles.wrap]}>
        {categories.map(category => <View key={category} style={styles.chip}><Text>{category}</Text></View>)}
      </View>
      <Text>2. Text yields space to a fixed image</Text>
      <View style={styles.productRow}>
        <Image source={sampleProduct.image} style={styles.thumbnail} resizeMode="contain"
          accessibilityLabel="Blue reading chair" />
        <View style={styles.copy}><Text>{sampleProduct.name}</Text><Text>{sampleProduct.description}</Text></View>
      </View>
      <Text>3. Basis, grow and shrink: compare narrow and wide windows</Text>
      <View style={styles.growthRow}>
        <View style={[styles.growthItem, styles.first]}><Text>A</Text></View>
        <View style={[styles.growthItem, styles.second]}><Text>B</Text></View>
      </View>
      <Text>4. Two or more lines distributed across a 280 dp stage</Text>
      <View style={[styles.stage, styles.lines]}>
        {categories.map(category => <View key={category} style={styles.lineItem}><Text>{category}</Text></View>)}
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  stage: { backgroundColor: '#efe8dc', padding: 8 },
  chip: { padding: 8, backgroundColor: '#9ac6cf' },
  productRow: { flexDirection: 'row', gap: 12 },
  thumbnail: { width: 80, height: 80 },
  growthRow: { flexDirection: 'row', gap: 8 },
  growthItem: { backgroundColor: '#f4bd63', minHeight: 48 },
  lineItem: { width: '40%', height: 40, backgroundColor: '#9ac6cf' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  // Start from 0 width, take all space left beside the 80 dp image, and shrink
  // (text wraps) instead of pushing the row wider than the screen.
  copy: { flexBasis: 0, flexGrow: 1, flexShrink: 1 },
  // Both start at 160 dp. Surplus above 320 + gap is split 1:2; on narrow
  // windows both shrink equally (same shrink factor and basis).
  first: { flexBasis: 160, flexGrow: 1, flexShrink: 1 },
  second: { flexBasis: 160, flexGrow: 2, flexShrink: 1 },
  // 40%-wide items wrap two per line, so 6 items always give 3 lines.
  // alignContent spreads the wrapped LINES over the 280 dp height (first at
  // top, last at bottom); alignItems would only align items inside each line.
  // Optional extension: alignContent: 'space-around' would also add space
  // above the first and below the last line, but then the last line no
  // longer sits at the bottom of the stage.
  lines: { height: 280, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-between' },
});
