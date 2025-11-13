import * as Haptics from "expo-haptics";
import { Pressable, Text } from "react-native";

import { Colors } from "@/constants/theme";
import { globalStyles } from "@/styles/global-styles";

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
}

const CalculatorButton = ({
  label,
  onPress,
  color = Colors.darkGray,
  blackText = false,
  doubleSize = false,
}: Props) => {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? 180 : 80,
      })}
      onPress={() => {
        Haptics.selectionAsync();
        onPress();
      }}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? "black" : "white",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default CalculatorButton;
