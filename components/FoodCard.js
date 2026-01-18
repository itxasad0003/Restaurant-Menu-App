import { router } from 'expo-router';
import { Image, Pressable, Text } from 'react-native';

export default function FoodCard({ item }) {
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/menu/[id]',
          params: {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.imageUrl,
            description: item.description,
          },
        })
      }
    >
      <Image source={{ uri: item.imageUrl }} style={{ height: 150 }} />
      <Text>{item.name}</Text>
      <Text>${item.price}</Text>
    </Pressable>
  );
}
