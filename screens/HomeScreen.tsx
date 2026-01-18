// import { StyleSheet, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import CategoryCard from "../components/CategoryCard";

// export default function HomeScreen({ navigation }) {
//   const categories = ["Starters", "Main Course", "Drinks", "Desserts"];

//   return (
//     <SafeAreaView style={styles.safe} edges={["top"]}>
//       <View style={styles.container}>
//         <Text style={styles.title}>🍽️ Restaurant Menu</Text>

//         {categories.map((cat) => (
//           <CategoryCard
//             key={cat}
//             title={cat}
//             onPress={() =>
//               navigation.navigate("Menu", { category: cat })
//             }
//           />
//         ))}
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: "#f5f5f5",
//   },
//   container: {
//     flex: 1,
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 16,
//   },
// });

import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View>
      <Text>Home Screen</Text>
    </View>
  );
}
