from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product, Customer, Order
from django.shortcuts import render

# TEMPLATE VIEWS
def index(request):
    return render(request, 'index.html')

def dashboard(request):
    return render(request, 'dashboard.html')

def customers(request):
    return render(request, 'customers.html')

def inventory(request):
    return render(request, 'inventory.html')

def reports(request):
    return render(request, 'reports.html')


# API VIEWS

@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    data = []

    for p in products:
        data.append({
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "image": p.image,
            "rating": p.rating
        })

    return Response(data)


@api_view(['POST'])
def add_customer(request):
    c = Customer.objects.create(
        name=request.data['name'],
        phone=request.data['phone']
    )
    return Response({"message": "Customer added"})


@api_view(['POST'])
def add_order(request):
    product = Product.objects.get(id=request.data['product_id'])
    customer = Customer.objects.get(id=request.data['customer_id'])

    order = Order.objects.create(
        product=product,
        customer=customer,
        quantity=request.data['quantity'],
        total_price=product.price * int(request.data['quantity'])
    )

    return Response({"message": "Order placed"})