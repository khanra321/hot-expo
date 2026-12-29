import { StyleSheet, Text, View } from 'react-native'

const Index = () => {
  return (
    <View style={styles.overview}>
      <Text style={styles.text}>first</Text>
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
    overview:{flex:1, justifyContent: "center", alignItems:"center" },
    text:{color: "red", fontSize:20, justifyContent: "center", alignItems:"center"}
})