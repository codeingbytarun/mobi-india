import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { PhoneListing } from '@/types';
import { launchImageLibraryAsync, MediaTypeOptions } from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddListingScreen() {
  const router = useRouter();
  const { shop } = useAuth();
  const { addListing, isLoading } = useData();

  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [price, setPrice] = useState('');
  const [storage, setStorage] = useState('128GB');
  const [ram, setRam] = useState('4GB');
  const [condition, setCondition] = useState<'excellent' | 'good' | 'fair' | 'needs-repairs'>('good');
  const [description, setDescription] = useState('');
  const [isNewArrival, setIsNewArrival] = useState(false);
  const [error, setError] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const conditions = ['excellent', 'good', 'fair', 'needs-repairs'];
  const storageOptions = ['64GB', '128GB', '256GB', '512GB', '1TB'];
  const ramOptions = ['2GB', '4GB', '6GB', '8GB', '12GB', '16GB'];

  const pickImage = async () => {
    try {
      const result = await launchImageLibraryAsync({
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled) {
        const uris = (result.assets as any[]).map((asset) => asset.uri);
        setSelectedImages([...selectedImages, ...uris]);
      }
    } catch (err) {
      setError('Failed to pick image');
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
  };

  const handleAddListing = async () => {
    setError('');
    if (!brand || !model || !price || !shop) {
      setError('Please fill all required fields');
      return;
    }

    try {
      // Use selected images or placeholder if none selected
      const images = selectedImages.length > 0 
        ? selectedImages 
        : ['https://via.placeholder.com/300x300?text=' + brand + model];

      const newListing: PhoneListing = {
        id: Math.random().toString(36).substr(2, 9),
        shopId: shop.id,
        brand,
        model,
        price: parseInt(price),
        storage,
        ram,
        condition,
        description,
        images,
        isNewArrival,
        isSold: false,
        views: 0,
        contacts: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await addListing(newListing);
      router.back();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add listing');
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>Add New Phone</ThemedText>
          <ThemedText style={styles.subtitle}>List your phone for sale</ThemedText>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Phone Details</ThemedText>

          <TextInput
            style={styles.input}
            placeholder="Brand (e.g., Apple, Samsung)"
            value={brand}
            onChangeText={setBrand}
            placeholderTextColor="#999"
          />

          <TextInput
            style={styles.input}
            placeholder="Model (e.g., iPhone 13, Galaxy S21)"
            value={model}
            onChangeText={setModel}
            placeholderTextColor="#999"
          />

          <TextInput
            style={styles.input}
            placeholder="Price in ₹"
            value={price}
            onChangeText={setPrice}
            keyboardType="number-pad"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Phone Images</ThemedText>
          <ThemedText style={styles.label}>Add images of your phone (optional)</ThemedText>

          <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
            <ThemedText style={styles.imagePickerText}>📸 Pick Images from Gallery</ThemedText>
          </TouchableOpacity>

          {selectedImages.length > 0 && (
            <View>
              <ThemedText style={[styles.label, { marginTop: 16, marginBottom: 12 }]}>
                Selected Images ({selectedImages.length})
              </ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
                {selectedImages.map((image, index) => (
                  <View key={index} style={styles.imageContainer}>
                    <Image source={{ uri: image }} style={styles.image} />
                    <TouchableOpacity
                      style={styles.removeImageButton}
                      onPress={() => removeImage(index)}
                    >
                      <ThemedText style={styles.removeImageText}>✕</ThemedText>
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Specifications</ThemedText>

          <ThemedText style={styles.label}>Storage</ThemedText>
          <View style={styles.optionGrid}>
            {storageOptions.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.optionButton, storage === opt && styles.optionButtonActive]}
                onPress={() => setStorage(opt)}
              >
                <ThemedText style={[styles.optionText, storage === opt && styles.optionTextActive]}>
                  {opt}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          <ThemedText style={styles.label}>RAM</ThemedText>
          <View style={styles.optionGrid}>
            {ramOptions.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.optionButton, ram === opt && styles.optionButtonActive]}
                onPress={() => setRam(opt)}
              >
                <ThemedText style={[styles.optionText, ram === opt && styles.optionTextActive]}>
                  {opt}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          <ThemedText style={styles.label}>Condition</ThemedText>
          <View style={styles.optionGrid}>
            {conditions.map((cond) => (
              <TouchableOpacity
                key={cond}
                style={[styles.optionButton, condition === cond && styles.optionButtonActive]}
                onPress={() => setCondition(cond as any)}
              >
                <ThemedText style={[styles.optionText, condition === cond && styles.optionTextActive]}>
                  {cond}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Additional Details</ThemedText>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Description (optional)"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />

          <View style={styles.switchRow}>
            <ThemedText style={styles.switchLabel}>Mark as New Arrival</ThemedText>
            <Switch value={isNewArrival} onValueChange={setIsNewArrival} />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleAddListing}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.buttonText}>Add Listing</ThemedText>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <ThemedText style={styles.link}>Cancel</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
    fontSize: 14,
    color: '#000',
  },
  textArea: {
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    marginRight: 8,
  },
  optionButtonActive: {
    backgroundColor: '#208AEF',
    borderColor: '#208AEF',
  },
  optionText: {
    fontSize: 12,
    color: '#666',
  },
  optionTextActive: {
    color: '#fff',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#208AEF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    textAlign: 'center',
    color: '#208AEF',
    marginTop: 16,
    fontSize: 14,
  },
  error: {
    color: '#d32f2f',
    marginBottom: 12,
    fontSize: 14,
  },
  imagePickerButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#208AEF',
    borderRadius: 8,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f7ff',
    marginBottom: 16,
  },
  imagePickerText: {
    color: '#208AEF',
    fontSize: 16,
    fontWeight: '600',
  },
  imageScroll: {
    marginBottom: 16,
  },
  imageContainer: {
    marginRight: 12,
    marginBottom: 12,
    position: 'relative',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#d32f2f',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeImageText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
