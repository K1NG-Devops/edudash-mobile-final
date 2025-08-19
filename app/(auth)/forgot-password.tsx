import { useAuth } from '@/contexts/SimpleWorkingAuth';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function ForgotPassword() {
	const { resetPassword, loading } = useAuth();
	const [email, setEmail] = useState('');
	const [msg, setMsg] = useState<string | null>(null);

	const onSubmit = async () => {
		const { error } = await resetPassword(email);
		setMsg(error ? error : 'If the email exists, a reset link has been sent.');
	};

	return (
		<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 }}>
			<Text style={{ fontSize: 20, fontWeight: '600' }}>Reset Password</Text>
			<TextInput placeholder="you@example.com" autoCapitalize="none" value={email} onChangeText={setEmail} style={{ width: '100%', maxWidth: 360, borderWidth: 1, borderRadius: 8, padding: 12 }} />
			<TouchableOpacity disabled={loading} onPress={onSubmit} style={{ backgroundColor: '#111827', padding: 12, borderRadius: 8 }}>
				<Text style={{ color: 'white' }}>{loading ? 'Sending…' : 'Send Reset Link'}</Text>
			</TouchableOpacity>
			{msg && <Text>{msg}</Text>}
		</View>
	);
}
