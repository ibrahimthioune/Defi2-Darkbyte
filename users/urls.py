from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)

from .views import LogoutView, MeView, RegisterView

urlpatterns = [
    # inscription
    path('register/', RegisterView.as_view(), name='register'),
    # login -> { access, refresh }
    path('login/', TokenObtainPairView.as_view(), name='login'),
    # alias compatible avec la doc JWT
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    # renouveler l'access token
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # vérifier un token
    path('token/verify/', TokenVerifyView.as_view(), name='token_verify'),
    # déconnexion (blacklist refresh)
    path('logout/', LogoutView.as_view(), name='logout'),
    # compte connecté : niveau + score
    path('me/', MeView.as_view(), name='me'),
]
