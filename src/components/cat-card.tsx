import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import * as AC from "@bacons/apple-colors";

const CAT_FACTS = [
  "Cats sleep for about 70% of their lives.",
  "A group of cats is called a clowder.",
  "Cats have over 20 vocalizations, including the purr.",
  "A cat's purr vibrates at 25-150 Hz, which can promote healing.",
  "Cats can rotate their ears 180 degrees.",
  "A cat has 230 bones in its body — more than a human.",
  "Cats can jump up to 6 times their length.",
  "A cat's nose print is unique, like a human fingerprint.",
  "Cats spend 30-50% of their day grooming themselves.",
  "The oldest known cat lived to be 38 years old.",
  "Cats can run up to 30 mph in short bursts.",
  "A cat's whiskers are as wide as its body.",
];

export default function CatCard({
  index,
  onRefresh,
}: {
  index: number;
  onRefresh: () => void;
}) {
  const [fact] = useState(
    () => CAT_FACTS[Math.floor(Math.random() * CAT_FACTS.length)]
  );

  return (
    <View
      style={{
        borderRadius: 20,
        borderCurve: "continuous",
        overflow: "hidden",
        backgroundColor: AC.secondarySystemBackground as any,
        boxShadow: "0px 2px 12px rgba(0,0,0,0.08)",
      }}
    >
      <Image
        source={`https://cataas.com/cat?index=${index}&width=600&height=400`}
        style={{
          width: "100%",
          aspectRatio: 3 / 2,
        }}
        contentFit="cover"
        transition={300}
      />
      <View style={{ padding: 16, gap: 12 }}>
        <Text
          selectable
          style={{
            fontSize: 15,
            lineHeight: 22,
            color: AC.label as any,
          }}
        >
          {fact}
        </Text>
        <Pressable
          onPress={onRefresh}
          style={({ pressed }) => ({
            alignSelf: "center",
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 12,
            borderCurve: "continuous",
            backgroundColor: AC.systemBlue as any,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text
            style={{
              color: "white",
              fontSize: 15,
              fontWeight: "600",
            }}
          >
            New Cat
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
