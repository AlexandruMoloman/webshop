from django.http import JsonResponse
from .models import SiteSettings
from django.http import HttpResponse

def home(request):
    return HttpResponse("<h1>Главная страница Django</h1><p>API: <a href='/api/logo/'>/api/logo/</a></p>")

def logo_view(request):
    s = SiteSettings.objects.first()
    if s and s.logo:
        logo_url = request.build_absolute_uri(s.logo.url)
        return JsonResponse({'logo': logo_url, 'updated_at': s.updated_at.isoformat()})
    return JsonResponse({'logo': None, 'updated_at': None})
