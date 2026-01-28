import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to dashboard (or login if we had auth)
  redirect('/dashboard');
}
