from django.db import models
from wagtail.models import Page
from wagtail.fields import RichTextField
from wagtail.admin.panels import FieldPanel

class HomePage(Page):
    template = "home/home_page.html"   # 👈 fuerza a usar este template

    hero_title = models.CharField(max_length=120, default="Hola Mundo!")
    hero_subtitle = RichTextField(blank=True)

    content_panels = Page.content_panels + [
        FieldPanel('hero_title'),
        FieldPanel('hero_subtitle'),
    ]