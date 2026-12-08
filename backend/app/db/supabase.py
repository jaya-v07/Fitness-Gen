from supabase import create_client, Client
from app.core.config import settings


def create_supabase_client() -> Client:
    """Create a fresh Supabase client (used for per-request auth calls so the shared DB client is not mutated)."""
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)


# Shared server-side client for database operations; do not call .auth sign-in/up methods on this instance.
supabase: Client = create_supabase_client()
