import { StyleSheet, Text, View } from 'react-native'

const setting = () => {
  return (
    <View style={styles.view}>
      <Text style={styles.text}>This is setting page.</Text>
    </View>
  )
}

export default setting

const styles = StyleSheet.create({
  view:{flex:1, justifyContent:"center", alignItems: "center"},
  text:{fontSize: 20, color:"green"}

})