import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import Login from '../pages/Login/Login.jsx';
import Signup from '../pages/Signup/Signup.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import NewsDetails from '../pages/NewsDetails/NewsDetails.jsx';
import GetNews from '../pages/Dashboard/GetNews.jsx';
import AddNews from '../pages/Dashboard/AddNews.jsx';
import EditNews from '../pages/Dashboard/EditNews.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';

import NotFound from '../pages/NotFound/NotFound.jsx';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />
      <Route
        path="/category/:category"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />
      <Route
        path="/news/:idOrSlug"
        element={
          <MainLayout>
            <NewsDetails />
          </MainLayout>
        }
      />
      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />
      <Route
        path="/signup"
        element={
          <MainLayout>
            <Signup />
          </MainLayout>
        }
      />
      <Route
        path="*"
        element={
          <MainLayout>
            <NotFound />
          </MainLayout>
        }
      />

      {/* Protected Admin Routes with AdminLayout */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/getnews"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <GetNews />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/addnews"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <AddNews />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-news/:id"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <EditNews />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
