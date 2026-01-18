import { useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, Text } from 'react-native';

export default function MenuDetails() {
  const { name, price, image, description } = useLocalSearchParams();

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Image
        source={{ uri: image as string }}
        style={{ width: '100%', height: 220, borderRadius: 12 }}
      />

      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 12 }}>
        {name}
      </Text>

      <Text style={{ marginVertical: 10 }}>{description}</Text>

      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        ${price}
      </Text>
    </ScrollView>
  );
}
