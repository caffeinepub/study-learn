import { createRouter, createRoute, createRootRoute, RouterProvider } from '@tanstack/react-router';
import LandingMenuPage from './pages/LandingMenuPage';
import SubjectPage from './pages/SubjectPage';
import AppLayout from './components/layout/AppLayout';

const rootRoute = createRootRoute({
  component: AppLayout
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingMenuPage
});

const subjectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/subject/$subjectId',
  component: SubjectPage
});

const routeTree = rootRoute.addChildren([indexRoute, subjectRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
