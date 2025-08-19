import { supabase } from '@/lib/supabase';

interface OnboardingRequestInput {
  preschoolName: string;
  adminName: string;
  adminEmail: string;
  phone?: string;
  address?: string;
  numberOfStudents?: string;
  numberOfTeachers?: string;
  message?: string;
}

export const createOnboardingRequest = async (requestData: OnboardingRequestInput) => {
  const { preschoolName, adminName, adminEmail, phone, address, numberOfStudents, numberOfTeachers, message } = requestData;

  // Attempt direct insert with anon key (RLS must allow). If it fails, produce a clear message.
  const { data, error } = await supabase.from('preschool_onboarding_requests').insert([
    {
      preschool_name: preschoolName,
      admin_name: adminName,
      admin_email: adminEmail,
      phone,
      address,
      number_of_students: numberOfStudents ? parseInt(numberOfStudents, 10) : null,
      number_of_teachers: numberOfTeachers ? parseInt(numberOfTeachers, 10) : null,
      message,
      status: 'pending',
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    const hint = 'Ensure RLS allows inserting onboarding requests or provide an Edge Function to handle this securely.';
    throw new Error(`${error.message}. ${hint}`);
  }

  // Best-effort: trigger email via Edge Function if configured
  try {
    await supabase.functions.invoke('send-email', {
      body: {
        to: adminEmail,
        subject: `Registration Received - ${preschoolName}`,
        html: `<p>Thanks ${adminName}, your school ${preschoolName} request was received.</p>`,
        templateType: 'onboarding',
        schoolName: preschoolName,
        principalName: adminName,
      },
    });
  } catch {}

  return data;
};
