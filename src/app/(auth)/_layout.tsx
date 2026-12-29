import { Slot } from 'expo-router';
import { Text, View } from 'react-native';

const Layout = () => {
  return (
    <View>
      <Text>Header</Text>
      <Slot/>
      <Text>Footer</Text>
    </View>
  )
}

export default Layout;
