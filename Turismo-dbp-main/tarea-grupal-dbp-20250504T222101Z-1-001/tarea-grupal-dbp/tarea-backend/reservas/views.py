from rest_framework import generics
from .models import Cliente, Lugar, Habitacion, Reserva, Ciudad
from .serializers import ClienteSerializer, LugarSerializer, HabitacionSerializer, ReservaSerializer, CiudadSerializer
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.contrib.auth.models import User
from django.contrib.auth import authenticate

#Cliente
class ClienteListCreateView(generics.ListCreateAPIView):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer

class ClienteDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer

class ClienteRegisterView(APIView):
    def post(self, request):
        data = request.data
        if Cliente.objects.filter(email=data.get('email')).exists():
            return Response({'error': 'El email ya está registrado.'}, status=status.HTTP_400_BAD_REQUEST)
        cliente = Cliente.objects.create(
            nombre=data.get('nombre'),
            apellido=data.get('apellido', ''),
            cedula=data.get('cedula', ''),
            email=data.get('email'),
            telefono=data.get('telefono')
        )
        return Response({'message': 'Registro exitoso', 'cliente': ClienteSerializer(cliente).data}, status=status.HTTP_201_CREATED)

class ClienteLoginView(APIView):
    def post(self, request):
        email = request.data.get('email')
        cedula = request.data.get('cedula', None)
        cliente = Cliente.objects.filter(email=email)
        if cedula:
            cliente = cliente.filter(cedula=cedula)
        cliente = cliente.first()
        if cliente:
            return Response({'message': 'Login exitoso', 'cliente': ClienteSerializer(cliente).data})
        else:
            return Response({'error': 'Credenciales incorrectas'}, status=status.HTTP_401_UNAUTHORIZED)

#Lugar
class LugarListCreateView(generics.ListCreateAPIView):
    queryset = Lugar.objects.all()
    serializer_class = LugarSerializer

class LugarDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Lugar.objects.all()
    serializer_class = LugarSerializer

#Habitacion
class HabitacionListCreateView(generics.ListCreateAPIView):
    queryset = Habitacion.objects.all()
    serializer_class = HabitacionSerializer

class HabitacionesPorLugarView(generics.ListAPIView):
    serializer_class = HabitacionSerializer

    def get_queryset(self):
        lugar_id = self.kwargs['lugar_id']
        return Habitacion.objects.filter(lugar_id=lugar_id)

class HabitacionDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Habitacion.objects.all()
    serializer_class = HabitacionSerializer

#Reserva
class ReservaListCreateView(generics.ListCreateAPIView):
    queryset = Reserva.objects.all()
    serializer_class = ReservaSerializer

    def post(self, request, *args, **kwargs):
        data = request.data.copy()
        cliente, _ = Cliente.objects.get_or_create(
            email=data.get('email'),
            defaults={
                'nombre': data.get('nombre'),
                'telefono': data.get('telefono'),
            }
        )
        data['cliente'] = cliente.id
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

class ReservasPorClienteView(generics.ListAPIView):
    serializer_class = ReservaSerializer
    
    def get_queryset(self):
        cliente_id = self.kwargs['cliente_id']
        return Reserva.objects.filter(cliente_id=cliente_id)

class ReservaDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Reserva.objects.all()
    serializer_class = ReservaSerializer

#Ciudad
class CiudadDetailView(APIView):
    def get(self, request, pk):
        try:
            ciudad = Ciudad.objects.get(pk=pk)
        except Ciudad.DoesNotExist:
            return Response({'error': 'Ciudad no encontrada'}, status=status.HTTP_404_NOT_FOUND)
        serializer = CiudadSerializer(ciudad)
        return Response(serializer.data)

class CiudadListCreateView(generics.ListCreateAPIView):
    queryset = Ciudad.objects.all()
    serializer_class = CiudadSerializer

class CiudadRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Ciudad.objects.all()
    serializer_class = CiudadSerializer

class LugaresPorCiudadView(generics.ListAPIView):
    serializer_class = LugarSerializer

    def get_queryset(self):
        ciudad_id = self.kwargs['ciudad_id']
        return Lugar.objects.filter(ciudad_id=ciudad_id)

class UserRegisterView(APIView):
    def post(self, request):
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        if not username or not email or not password:
            return Response({'error': 'Todos los campos son requeridos.'}, status=status.HTTP_400_BAD_REQUEST)
        if User.objects.filter(username=username).exists():
            return Response({'error': 'El usuario ya existe.'}, status=status.HTTP_400_BAD_REQUEST)
        user = User.objects.create_user(username=username, email=email, password=password)
        return Response({'message': 'Usuario registrado correctamente.'}, status=status.HTTP_201_CREATED)

class UserLoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if user:
            return Response({'message': 'Login exitoso', 'user': UserSerializer(user).data})
        else:
            return Response({'error': 'Credenciales inválidas'}, status=status.HTTP_401_UNAUTHORIZED)

