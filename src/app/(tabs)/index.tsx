import CardComponent from "@/src/components/Card";
import { View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        margin: 16,
      }}
    >
      <CardComponent />
      {/* <Button
        icon="camera"
        mode="contained"
        onPress={() => console.log("Pressed")}
      >
        Press me
      </Button> */}
    </View>
  );
}
