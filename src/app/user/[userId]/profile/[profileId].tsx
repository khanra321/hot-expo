import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const profileId = () => {
    const {userId, profileId} = useLocalSearchParams();
  return (
    <View style={styles.coverView}>
      <Text style={styles.linkText}>this is userId page id is  {userId}</Text>
      <Text style={styles.linkText}>this is userId page id is  {profileId}</Text>
    </View>
  )
}

export default profileId

const styles = StyleSheet.create({
    coverView:{ flex: 1, gap: 30, justifyContent: "center", alignItems: "center", },
    linkText:{ color: "red"}
})