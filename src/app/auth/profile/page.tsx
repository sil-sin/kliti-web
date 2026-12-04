import { redirect } from 'next/navigation'

// The client's page is /gallery; sign-in and older links still point here
export default function Profile() {
  redirect('/gallery')
}
