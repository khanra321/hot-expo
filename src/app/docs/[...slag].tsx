import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const docsSlagePage = () => {
    const {slag} = useLocalSearchParams();
        return (
            <View style = {styles.coverView}>
                <Text style = {styles.linkText}>SlagePage {slag}</Text>
            </View>
        )
    }

export default docsSlagePage


const styles = StyleSheet.create({
    coverView:{ flex: 1, gap: 30, justifyContent: "center", alignItems: "center", },
    linkText:{ fontSize: 50, color: "orenge"}
})