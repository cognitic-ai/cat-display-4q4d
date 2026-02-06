import { useCallback, useState } from "react";
import { ScrollView, View } from "react-native";
import * as AC from "@bacons/apple-colors";
import CatCard from "@/components/cat-card";

export default function IndexRoute() {
  const [catIndex, setCatIndex] = useState(0);

  const handleRefresh = useCallback(() => {
    setCatIndex((prev) => prev + 1);
  }, []);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor: AC.systemBackground as any,
      }}
      contentContainerStyle={{
        padding: 16,
        paddingTop: process.env.EXPO_OS === "web" ? 80 : 16,
      }}
    >
      <View style={{ gap: 16, maxWidth: 600, alignSelf: "center", width: "100%" }}>
        <CatCard key={catIndex} index={catIndex} onRefresh={handleRefresh} />
      </View>
    </ScrollView>
  );
}
