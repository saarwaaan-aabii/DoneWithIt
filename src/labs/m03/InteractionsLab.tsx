import { useState } from 'react';
import { Alert, Button, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

// Optional extension: the favorite could use the core <Switch> instead of a
// Pressable. It gives the platform's native look and announces its on/off
// state automatically, but it offers less control over styling and the
// pressed-state feedback, and reads as a setting rather than an action.

export default function InteractionsLab() {
  const [favorite, setFavorite] = useState(false);
  const [reserved, setReserved] = useState(false);

  function showDetails() {
    Alert.alert(sampleProduct.name, sampleProduct.description);
  }

  function toggleFavorite() {
    setFavorite(current => !current);
  }

  function confirmReservation() {
    Alert.alert('Reserve locally', `Reserve ${sampleProduct.name} in this preview?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reserve', onPress: () => setReserved(true) },
    ]);
  }

  return (
    <View style={styles.container}>
      <Image source={sampleProduct.image} style={styles.image} resizeMode="contain"
        accessibilityLabel="Blue reading chair" />
      <Text style={styles.title}>{sampleProduct.name} - {sampleProduct.price}</Text>
      <Button title="Show details" onPress={showDetails} />
      <Pressable onPress={toggleFavorite} accessibilityRole="button"
        accessibilityLabel="Toggle favorite" accessibilityState={{ selected: favorite }}
        style={({ pressed }) => [styles.favorite, favorite && styles.saved, pressed && styles.pressed]}>
        <Text style={favorite ? styles.savedText : styles.favoriteText}>
          {favorite ? '★ Saved to favorites' : '☆ Add to favorites'}
        </Text>
      </Pressable>
      <Button title="Reserve locally" onPress={confirmReservation} />
      <Text accessibilityLiveRegion="polite" style={styles.feedback}>
        {reserved ? 'Reserved in this preview only.' : 'No reservation yet.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  image: { width: '100%', height: 160 },
  title: { fontSize: 20, fontWeight: '600' },
  favorite: { padding: 16, minHeight: 48, backgroundColor: '#e4eff0', borderRadius: 8, justifyContent: 'center' },
  saved: { backgroundColor: '#285c70' },
  pressed: { opacity: 0.55 },
  favoriteText: { fontSize: 16, color: '#285c70', fontWeight: '600' },
  savedText: { fontSize: 16, color: '#ffffff', fontWeight: '700' },
  feedback: { fontSize: 16 },
});
