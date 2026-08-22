import { View, Text } from "react-native";

export default function MyComponent() {
  // Reproduction steps:
  //
  // 1. Change `bg-blue-700/81` to end with `/82`.
  // 2. Change `Foo` to `Bar`.
  // 3. Save the file.
  //
  // Observe that the app reloads and the text updated correctly but the
  // background disappeared.
  return (
    <View className="size-40 bg-blue-700/81">
      <Text className="text-gray-800 dark:text-white">Foo</Text>
    </View>
  );
}