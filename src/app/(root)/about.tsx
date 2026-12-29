import { Link } from 'expo-router';
import { View, Text } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={{flex: 1, justifyContent: "center", alignItems:"center"}}>
      <Text>This page comming from RootIndex page</Text>
      <Link style= {{color:"green"}} href="/(auth)/sign-up">sing-in</Link>
    </View>
  )
}

export default AboutScreen;