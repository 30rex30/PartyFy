import { StyleSheet, Text, View, ScrollView } from 'react-native';
import {homeStyles} from "../Home/homeStyles"

export function HomeScreen() {
  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: '#0c0b12' }}
      contentContainerStyle={homeStyles.scrollContainer}
    >
      <View style={homeStyles.container}>
        <Text style={homeStyles.texto}>Tela Home</Text>
      </View>
    </ScrollView> // <-- Vê bem: usa sempre a tag de fecho correta!
  );
}

