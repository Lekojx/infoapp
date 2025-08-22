import {View, Text, Pressable} from'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import EventsSecondScreen from './EventsSecondScreen';

const EventsScreen = ({navigation}) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Events!</Text>
    <Pressable 
    onPress={() => navigation.navigate('EventsSecond')} 
    style={{ backgroundColor: 'green', padding:10, borderRadius:20}}>
      <Text style={{ color: 'blue' }}>Go to 2nd Screen</Text> 
    </Pressable>
  </View>
);

const Stack = createStackNavigator();

const EventsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="EventsHome" component={EventsScreen} />
      <Stack.Screen name="EventsSecond" component={EventsSecondScreen} />
    </Stack.Navigator>
  );
};

export default EventsStack;