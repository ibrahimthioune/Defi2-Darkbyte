from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import PlayerProfile, User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    pass


@admin.register(PlayerProfile)
class PlayerProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'level', 'total_score', 'best_score', 'games_played', 'games_won')
    readonly_fields = ('created_at', 'updated_at')
