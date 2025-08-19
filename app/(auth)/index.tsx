import { Link } from 'expo-router';
import { View, Text } from 'react-native';

export default function AuthIndex() {
	return (
		<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
			<Text>Auth</Text>
			<Link href="/(auth)/sign-in">Go to Sign In</Link>
			<Link href="/(auth)/sign-up">Go to Sign Up</Link>
		</View>
	);
}
