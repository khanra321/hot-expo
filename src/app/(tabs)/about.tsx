import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const About = () => {
  return (
    <View style={styles.view}>
      <Text style={styles.text}>About</Text>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
  view:{flex:1, justifyContent:"center", alignItems: "center"},
  text:{fontSize: 20, color:"green"}

})