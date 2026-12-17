import StudentDesk from '@/components/StudentDesk';
import AuthForm from '@/components/AuthForm';

export const metadata = { title: 'Sign in · Shabab News' };

export default function LoginPage() {
  return <StudentDesk id={9}><AuthForm mode="login" /></StudentDesk>;
}

