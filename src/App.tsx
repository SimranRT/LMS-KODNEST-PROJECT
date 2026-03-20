import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from '../lms-project/frontend/src/components/Layout/AppShell';
import { AuthGuard } from '../lms-project/frontend/src/components/Auth/AuthGuard';
import HomePage from '../lms-project/frontend/src/app/page';
import LoginPage from '../lms-project/frontend/src/app/auth/login/page';
import RegisterPage from '../lms-project/frontend/src/app/auth/register/page';
import SubjectPage from '../lms-project/frontend/src/app/subjects/[subjectId]/page';
import VideoPage from '../lms-project/frontend/src/app/subjects/[subjectId]/video/[videoId]/page';
import ProfilePage from '../lms-project/frontend/src/app/profile/page';

export default function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          
          <Route path="/subjects/:subjectId" element={
            <AuthGuard>
              <SubjectPage />
            </AuthGuard>
          } />
          
          <Route path="/subjects/:subjectId/video/:videoId" element={
            <AuthGuard>
              <VideoPage />
            </AuthGuard>
          } />

          <Route path="/profile" element={
            <AuthGuard>
              <ProfilePage />
            </AuthGuard>
          } />
        </Routes>
      </AppShell>
    </Router>
  );
}
