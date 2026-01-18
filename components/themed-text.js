import { useThemeColor } from "@/hooks/use-theme-color";
import { StyleSheet, Text } from "react-native";

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    "text"
  );

  return (
    <Text
      style={[
        { color },
        type === "default" ? styles.default : null,
        type === "title" ? styles.title : null,
        type === "defaultSemiBold" ? styles.defaultSemiBold : null,
        type === "subtitle" ? styles.subtitle : null,
        type === "link" ? styles.link : null,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: "#0a7ea4",
  },
});
