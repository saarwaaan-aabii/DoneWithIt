import { Image, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

// Optional extension — alternative: use <ImageBackground> (built into react-native)
// and overlay the name and price on top of the picture. Tradeoff: a more compact
// "card" look, but text over an illustration needs a contrast scrim to stay
// readable and the layout depends on the image's aspect ratio. A plain vertical
// stack (below) keeps the text readable at any font scale and is simpler to
// make accessible, at the cost of using more vertical space.

export default function CoreComponentsLab() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading} accessibilityRole="header">DoneWithIt</Text>
      <Image
        source={sampleProduct.image}
        style={styles.image}
        resizeMode="contain"
        accessible
        accessibilityRole="image"
        accessibilityLabel="Illustration of a blue upholstered reading chair with wooden legs"
      />
      <Text style={styles.name}>{sampleProduct.name}</Text>
      <Text style={styles.price}>{sampleProduct.price}</Text>
      <Text style={styles.description}>{sampleProduct.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  heading: { fontSize: 28, fontWeight: '700', color: '#285c70', marginBottom: 16 },
  image: { width: '100%', height: 220, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '600', color: '#222', marginBottom: 4 },
  price: { fontSize: 18, fontWeight: '700', color: '#285c70', marginBottom: 12 },
  description: { fontSize: 16, lineHeight: 24, color: '#444' },
});
