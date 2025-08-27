import React from "react";
import { View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";

const CardComponent = () => {
  const LeftContent = (props: any) => <Avatar.Icon {...props} icon="folder" />;
  return (
    <View>
      <Card>
        <Card.Cover
          source={{
            uri: "https://plus.unsplash.com/premium_photo-1755612139894-7f904df6d21f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
        />
        <Card.Title
          title="Cliked By Clay Banks"
          subtitle="Camping Site Image"
          left={LeftContent}
        />
        <Card.Content>
          <Text variant="bodyMedium">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quae atque
            laborum nulla aperiam rem numquam eveniet nam dolore vel porro
            adipisci ipsa doloremque optio error voluptate pariatur, omnis fugit
            suscipit!
          </Text>
        </Card.Content>
        <Card.Actions>
          {/* <Button>Cancel</Button> */}
          <Button>OPEN</Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

export default CardComponent;
