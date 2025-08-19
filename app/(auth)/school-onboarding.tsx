import { IconSymbol } from '@/components/ui/IconSymbol';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { createOnboardingRequest } from '@/lib/services/onboardingService';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Step = 1 | 2 | 3 | 4;

export default function SchoolOnboarding() {
  const [step, setStep] = useState<Step>(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ schoolName: '', adminName: '', adminEmail: '', adminPhone: '', schoolAddress: '', expectedStudents: '', expectedTeachers: '' });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const update = (k: string, v: string) => { setForm((p) => ({ ...p, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: '' })); };

  const nextStep = (p: Step): Step => (p === 1 ? 2 : p === 2 ? 3 : p === 3 ? 4 : 4);
  const prevStep = (p: Step): Step => (p === 4 ? 3 : p === 3 ? 2 : p === 2 ? 1 : 1);

  const validate = (s: Step) => {
    const e: any = {};
    if (s === 1) {
      if (!form.schoolName.trim()) e.schoolName = 'Required';
      if (!form.expectedStudents.trim() || isNaN(Number(form.expectedStudents))) e.expectedStudents = 'Enter a number';
    }
    if (s === 2) {
      if (!form.adminName.trim()) e.adminName = 'Required';
      if (!form.adminEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail)) e.adminEmail = 'Valid email required';
    }
    setErrors(e); return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validate(step)) setStep(nextStep); };
  const handleBack = () => setStep(prevStep);

  const handleSubmit = async () => {
    if (!(validate(1) && validate(2))) { Alert.alert('Incomplete', 'Please complete required fields.'); return; }
    try {
      setSubmitting(true);
      await createOnboardingRequest({ preschoolName: form.schoolName.trim(), adminName: form.adminName.trim(), adminEmail: form.adminEmail.trim(), phone: form.adminPhone.trim() || undefined, address: form.schoolAddress.trim() || undefined, numberOfStudents: form.expectedStudents.trim(), numberOfTeachers: form.expectedTeachers.trim() || undefined, message: undefined });
      setStep(4);
      Alert.alert('Submitted', 'Your school registration request was sent.');
      setTimeout(() => router.replace('/(auth)/sign-in'), 1000);
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'Submission failed.');
    } finally { setSubmitting(false); }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <SafeAreaView style={styles.flex}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                <IconSymbol name="chevron.left" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={styles.title}>Register Your School</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
              {step < 4 ? (
                <>
                  {step === 1 && (
                    <View style={styles.formGroup}>
                      <Text style={styles.label}>School Name *</Text>
                      <View style={[styles.inputContainer, errors.schoolName && styles.inputError]}>
                        <IconSymbol name="building.2" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="Your school name" placeholderTextColor="#FFFFFF80" value={form.schoolName} onChangeText={(t) => update('schoolName', t)} />
                      </View>
                      {errors.schoolName && <Text style={styles.errorText}>{errors.schoolName}</Text>}

                      <Text style={[styles.label, { marginTop: 12 }]}>Expected Students *</Text>
                      <View style={[styles.inputContainer, errors.expectedStudents && styles.inputError]}>
                        <IconSymbol name="graduationcap.fill" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="Number of students" placeholderTextColor="#FFFFFF80" keyboardType="number-pad" value={form.expectedStudents} onChangeText={(t) => update('expectedStudents', t)} />
                      </View>
                      {errors.expectedStudents && <Text style={styles.errorText}>{errors.expectedStudents}</Text>}
                    </View>
                  )}

                  {step === 2 && (
                    <View style={styles.formGroup}>
                      <Text style={styles.label}>Administrator *</Text>
                      <View style={[styles.inputContainer, errors.adminName && styles.inputError]}>
                        <IconSymbol name="person.fill" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="Full name" placeholderTextColor="#FFFFFF80" value={form.adminName} onChangeText={(t) => update('adminName', t)} />
                      </View>
                      {errors.adminName && <Text style={styles.errorText}>{errors.adminName}</Text>}

                      <Text style={[styles.label, { marginTop: 12 }]}>Admin Email *</Text>
                      <View style={[styles.inputContainer, errors.adminEmail && styles.inputError]}>
                        <IconSymbol name="envelope.fill" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="admin@yourschool.com" placeholderTextColor="#FFFFFF80" value={form.adminEmail} onChangeText={(t) => update('adminEmail', t)} keyboardType="email-address" autoCapitalize="none" />
                      </View>
                      {errors.adminEmail && <Text style={styles.errorText}>{errors.adminEmail}</Text>}
                    </View>
                  )}

                  {step === 3 && (
                    <View style={styles.formGroup}>
                      <Text style={styles.label}>Optional Info</Text>
                      <View style={styles.inputContainer}>
                        <IconSymbol name="phone.fill" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="Phone" placeholderTextColor="#FFFFFF80" value={form.adminPhone} onChangeText={(t) => update('adminPhone', t)} keyboardType="phone-pad" />
                      </View>
                      <View style={styles.inputContainer}>
                        <IconSymbol name="location.fill" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="Address" placeholderTextColor="#FFFFFF80" value={form.schoolAddress} onChangeText={(t) => update('schoolAddress', t)} />
                      </View>
                      <View style={styles.inputContainer}>
                        <IconSymbol name="person.3" size={20} color="#FFFFFF80" />
                        <TextInput style={styles.input} placeholder="# Teachers" placeholderTextColor="#FFFFFF80" value={form.expectedTeachers} onChangeText={(t) => update('expectedTeachers', t)} keyboardType="number-pad" />
                      </View>
                    </View>
                  )}

                  <View style={styles.actions}>
                    {step > 1 && (
                      <TouchableOpacity style={[styles.secondaryButton, { flex: 1 }]} onPress={handleBack}>
                        <IconSymbol name="chevron.left" size={20} color="#FFFFFF" />
                        <Text style={styles.secondaryButtonText}>Back</Text>
                      </TouchableOpacity>
                    )}
                    {step < 3 && (
                      <TouchableOpacity style={[styles.primaryButton, { flex: 1 }]} onPress={handleNext}>
                        <Text style={styles.primaryButtonText}>Next</Text>
                      </TouchableOpacity>
                    )}
                    {step === 3 && (
                      <TouchableOpacity style={[styles.primaryButton, { flex: 1 }]} onPress={handleSubmit}>
                        {submitting ? <LoadingSpinner compact color="#1e3c72" /> : <Text style={styles.primaryButtonText}>Submit</Text>}
                      </TouchableOpacity>
                    )}
                  </View>
                </>
              ) : (
                <View style={styles.success}>
                  <IconSymbol name="checkmark.circle.fill" size={40} color="#10B981" />
                  <Text style={styles.successTitle}>Submitted!</Text>
                  <Text style={styles.successText}>We'll review your request and contact you by email.</Text>
                </View>
              )}
            </ScrollView>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 }, container: { flex: 1 }, content: { padding: 24, gap: 16 },
  header: { paddingTop: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  backButton: { position: 'absolute', left: 20, top: 20, padding: 8 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
  formGroup: { gap: 8 }, label: { color: '#FFFFFF', fontWeight: '600', marginBottom: 6 },
  inputContainer: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: '#FFFFFF20', borderRadius: 12, paddingHorizontal: 14, borderWidth: 1, borderColor: '#FFFFFF30' },
  input: { flex: 1, height: 48, color: '#FFFFFF', fontSize: 16 }, inputError: { borderColor: '#FCA5A5' },
  errorText: { color: '#FCA5A5', fontSize: 12 }, actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  primaryButton: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, alignItems: 'center' },
  primaryButtonText: { color: '#1e3c72', fontSize: 16, fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#FFFFFF30', borderRadius: 12, padding: 14, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#FFFFFF40' },
  secondaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  success: { alignItems: 'center', gap: 8, marginTop: 40 }, successTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' }, successText: { color: '#FFFFFFAA', textAlign: 'center' },
});
