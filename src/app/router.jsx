import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import { Home } from '../pages/Home';
import { Studio } from '../pages/Studio';
import { Games } from '../pages/Games';
import { ProjectDetail } from '../pages/ProjectDetail';
import { Team } from '../pages/Team';
import { Contact } from '../pages/Contact';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: 'studio', element: <Studio /> },
        { path: 'games', element: <Games /> },
        { path: 'games/:slug', element: <ProjectDetail /> },
        { path: 'team', element: <Team /> },
        { path: 'contact', element: <Contact /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);
