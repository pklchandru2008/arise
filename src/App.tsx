import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import CategoryDetail from './pages/CategoryDetail';
import LessonDetail from './pages/LessonDetail';
import Practice from './pages/Practice';
import Quiz from './pages/Quiz';
import DailyChallenges from './pages/DailyChallenges';
import Progress from './pages/Progress';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Education from './pages/Education';
import TamilLearning from './pages/TamilLearning';
import KuralDetail from './pages/KuralDetail';

// Route table. Public pages are open; everything under <ProtectedRoute> needs a logged-in user.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:categoryId" element={<CategoryDetail />} />
          <Route path="/learn/:categoryId/:lessonId" element={<LessonDetail />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/daily-challenges" element={<DailyChallenges />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/education" element={<Education />} />
          <Route path="/education/tamil" element={<TamilLearning />} />
          <Route path="/education/kural/:kuralNumber" element={<KuralDetail />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
