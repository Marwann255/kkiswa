import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

export function Probe() {
  return (
    <>
      <View className="d-reveal">x</View>
      <Pressable className="d-btn" onPress={() => {}} >
        y
      </Pressable>
      <Link href="/home" className="d-navlink">
        z
      </Link>
    </>
  );
}
