import {
    Button,
    Image,
    ScrollView,
    Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params;

  const addToFavorites = () => {
    navigation.navigate("Favorites", {
      favorites: [item], // simple & safe for now
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>

        <Image
          source={{ uri: item.imageUrl }}
          style={{
            width: "100%",
            height: 220,
            borderRadius: 10,
            marginBottom: 12,
          }}
          resizeMode="cover"
        />

        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 6 }}>
          {item.name}
        </Text>

        <Text style={{ marginBottom: 6 }}>
          {item.description}
        </Text>

        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>
          ${item.price}
        </Text>

        <Button
          title="Add to Favorites ❤️"
          onPress={addToFavorites}
        />

      </ScrollView>
    </SafeAreaView>
  );
}
