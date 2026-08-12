import { StatusBar } from "expo-status-bar";
import { Button, ImageSource, ImageURISource, Text, View } from "react-native";
import { withUniwind } from "uniwind";
import { Image } from "expo-image";
import { useState } from "react";

const StyledImage = withUniwind(Image);

const images: ImageURISource[] = [
  require("../image1.png"),
  require("../image2.png"),
  require("../image3.png"),
  require("../image4.png")
]

export default function App() {
  const [source, setSource] = useState(images[0]);

  return (
    <View className="flex-1 bg-white dark:bg-black items-center justify-center px-8">
      <StyledImage source={source} transition={200} className="size-40" />
      <Button onPress={() => {
        setSource(prev => images.at((images.indexOf(prev) + 1) % images.length)!)
      }} title="Shuffle" />

      {/* Heading */}
      <Text className="text-4xl font-extrabold text-gray-800 dark:text-white mb-3 tracking-tight">
        🚀 Welcome
      </Text>

      {/* Subheading */}
      <Text className="text-xl dark:text-white text-gray-700 mb-8 text-center leading-relaxed">
        Build beautiful apps with{" "}
        <Text className="text-blue-500 font-semibold">
          Expo (Router) + Uniwind 🔥
        </Text>
      </Text>

      {/* Instruction text */}
      <Text className="text-base text-gray-600 dark:text-white text-center max-w-sm">
        Start customizing your app by editing{" "}
        <Text className="font-semibold text-gray-800 dark:text-white">
          app/index.tsx
        </Text>
      </Text>

      <StatusBar style="dark" />
    </View >
  );
}
