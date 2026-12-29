import { StyleSheet, Text, View } from 'react-native'

const Details = () => {
  return (
    <View style={styles.view}>
      <Text style={styles.text}>Details page.</Text>
    </View>
  )
}

export default Details

const styles = StyleSheet.create({
  view:{flex:1, justifyContent:"center", alignItems: "center"},
  text:{fontSize: 20, color:"green"}

})