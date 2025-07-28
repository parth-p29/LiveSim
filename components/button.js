import { StyleSheet, View, Pressable, Text } from "react-native";

export default function Button({ label, func }) {
  return (
    <View style={styles.buttonContainer}>
      <Pressable style={styles.button} onPress={func}>
        <Text style={styles.buttonLabel}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: "100%",
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  button: {
    borderRadius: 10,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonLabel: {
    color: "black",
    fontSize: 17,
    fontWeight: "300",
    letterSpacing: "1",
  },
});
