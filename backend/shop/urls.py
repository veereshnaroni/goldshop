from django.urls import path
from shop import views

urlpatterns = [
    path('', views.index, name='index'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('customers/', views.customers, name='customers'),
    path('inventory/', views.inventory, name='inventory'),
    path('reports/', views.reports, name='reports'),

    # API
    path('api/products/', views.get_products, name='get_products'),
    path('api/add_customer/', views.add_customer, name='add_customer'),
    path('api/add_order/', views.add_order, name='add_order'),
]