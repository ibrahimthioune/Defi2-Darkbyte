"""Modèle utilisateur Casse-site.

On utilise un *custom user model* dès le départ (`AUTH_USER_MODEL = 'users.User'`).
Aucun mot de passe n'est stocké en clair : Django applique son hashage.
"""
from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver


def level_for_xp(xp: int) -> int:
    """Courbe de progression douce : niv.1=0, niv.2=100, niv.3=400, niv.4=900…"""
    return int((max(int(xp or 0), 0) / 100) ** 0.5) + 1


def xp_for_level(level: int) -> int:
    return (max(int(level or 1), 1) - 1) ** 2 * 100


class User(AbstractUser):
    """Utilisateur du jeu. On garde tout le comportement Django + email unique."""

    email = models.EmailField(unique=True, blank=True)

    def __str__(self) -> str:
        return self.username


class PlayerProfile(models.Model):
    """Statistiques de jeu liées 1-1 à l'utilisateur (niveau + score)."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='profile',
    )

    # --- niveau + score (ce que l'utilisateur veut connaître) ---
    total_score = models.PositiveIntegerField(default=0)   # XP accumulée
    level = models.PositiveIntegerField(default=1)         # niveau de progression dérivé
    best_score = models.PositiveIntegerField(default=0)    # meilleur score sur une partie

    # --- stats ---
    games_played = models.PositiveIntegerField(default=0)
    games_won = models.PositiveIntegerField(default=0)
    bricks_broken_total = models.PositiveIntegerField(default=0)
    max_combo = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # ---------- dérivés ----------
    @property
    def xp(self) -> int:
        return self.total_score

    @property
    def next_level_xp(self) -> int:
        return xp_for_level(self.level + 1)

    @property
    def xp_to_next_level(self) -> int:
        return max(0, self.next_level_xp - self.total_score)

    def recompute_level(self) -> None:
        self.level = level_for_xp(self.total_score)

    def __str__(self) -> str:
        return f"{self.user.username} (niv. {self.level})"


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_player_profile(sender, instance, created, **kwargs):
    """Crée automatiquement le profil à l'inscription."""
    if created:
        PlayerProfile.objects.get_or_create(user=instance)
