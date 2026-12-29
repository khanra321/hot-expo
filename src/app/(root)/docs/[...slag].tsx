import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const docsSlagePage = () => {
    const {slag} = useLocalSearchParams();
    const routes = slag.join(", ")
        return (
            <View style = {styles.coverView}>
                <Text style = {styles.linkText}>{routes}</Text>
            </View>
        )
    }

export default docsSlagePage


const styles = StyleSheet.create({
    coverView:{ flex: 1, gap: 30, justifyContent: "center", alignItems: "center", },
    linkText:{ fontSize: 30, color: ""}
})