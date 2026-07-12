import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "@/src/theme";
export function ErrorState({ message }: { message: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
  },
  text: { color: colors.danger, fontSize: 13, fontWeight: "700" },
});
