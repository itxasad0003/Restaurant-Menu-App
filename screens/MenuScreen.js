import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FoodCard from "../components/FoodCard";
import { db } from "../firebase/config";

export default function MenuScreen({ route, navigation }) {
  const { category } = route.params;
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    const q = query(
      collection(db, "foods"),
      where("category", "==", category)
    );

    const snapshot = await getDocs(q);
    setFoods(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const filteredFoods = foods.filter(item =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.container}>

        <TextInput
          placeholder="Search food..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        <FlatList
          data={filteredFoods}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <FoodCard
              item={item}
              onPress={() =>
                navigation.navigate("Details", { item })
              }
            />
          )}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    flex: 1,
  },
  search: {
    padding: 12,
    margin: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});
