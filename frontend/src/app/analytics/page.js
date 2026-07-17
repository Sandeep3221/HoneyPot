import { redirect } from 'next/navigation';

// Analytics content has been moved into the Dashboard page.
// Redirect any bookmarks or stale links back to /.
export default function AnalyticsRedirect() {
  redirect('/');
}
