import { openBrowserAsync, WebBrowserPresentationStyle } from "expo-web-browser";
import { Linking, Pressable, Text } from "react-native";

export function ExternalLink({ href, children, style }) {
  const handlePress = async () => {
    try {
      await openBrowserAsync(href, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
      });
    } catch {
      Linking.openURL(href);
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <Text style={style}>{children}</Text>
    </Pressable>
  );
}
