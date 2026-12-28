import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native'

const productIdPage = () => {
  const {productId} = useLocalSearchParams();
  return (
    <View style = {styles.coverView}>
      <Text style = {styles.linkText}>This is product page id {productId}</Text>
    </View>
  )
}

export default productIdPage

const styles = StyleSheet.create({
  coverView:{ flex: 1, gap: 30, justifyContent: "center", alignItems: "center", },
  linkText:{ color: "blue"}
})