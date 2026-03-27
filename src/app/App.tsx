import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/features/auth/LoginPage';
import { ProductsPage } from '@/features/products/ProductsPage';
import { ProtectedRoute } from '@/shared/ui/ProtectedRoute';
import { useAuthStore } from '@/features/auth/store';
import { setUnauthorizedHandler } from '@/shared/api/axios';

useAuthStore.getState().initAuth();
setUnauthorizedHandler(() => {
    useAuthStore.getState().logout();
});

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <ProductsPage />
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
