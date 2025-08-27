import useTheme from "@/src/hooks/useTheme";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

const Settings = () => {
  const { toggleTheme } = useTheme();
  return (
    <View style={{ margin: 16 }}>
      <Text variant="headlineSmall" style={styles.settingTxt}>
        Settings
      </Text>
      <Button icon="repeat" mode="outlined" onPress={toggleTheme}>
        Toggle Theme
      </Button>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  settingTxt: {
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 16,
  },
});
