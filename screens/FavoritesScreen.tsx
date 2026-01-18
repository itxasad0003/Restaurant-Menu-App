// import { FlatList, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import FoodCard from "../components/FoodCard";

// export default function FavoritesScreen({ route }) {
//   const favorites = route.params?.favorites || [];

//   return (
//     <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
//       <View style={{ flex: 1, padding: 16 }}>
//         <FlatList
//           data={favorites}
//           keyExtractor={(item, index) => item.id ?? index.toString()}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 80 }}
//           renderItem={({ item }) => <FoodCard item={item} />}
//           ListEmptyComponent={
//             <Text style={{ textAlign: "center", marginTop: 40, fontSize: 16 }}>
//               ❤️ No favorites yet
//             </Text>
//           }
//         />
//       </View>
//     </SafeAreaView>
//   );
// }

import { Text, View } from 'react-native';

export default function FavoritesScreen() {
  return (
    <View>
      <Text>Favorites Screen</Text>
    </View>
  );
}
