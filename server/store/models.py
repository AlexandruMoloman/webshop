from django.db import models

class SiteSettings(models.Model):
    logo=models.ImageField(upload_to='logos/', blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        try:
            old = SiteSettings.objects.get(pk=self.pk)
        except SiteSettings.DoesNotExist:
            old = None

        super().save(*args,**kwargs)

        if old and old.logo and old.logo.name != (self.logo.name if self.logo else None):
            old.logo.delete(save=False)

    def delete(self, *args, **kwargs):

        if self.logo:
            self.logo.delete(save=False)
        super().delete(*args, **kwargs)

    def __str__(self):
            return "Site Settings"
