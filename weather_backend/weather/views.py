import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response

API_KEY = "b89454d8165ec0420ca4c679f0c4a5a3"

@api_view(['GET'])
def get_weather(request):
    city = request.query_params.get('city')
    if not city:
        return Response({"error": "City parameter is required"}, status=400)

    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
    res = requests.get(url)

    if res.status_code != 200:
        return Response({"error": "City not found"}, status=404)

    data = res.json()
    result = {
        "city": data["name"],
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "condition": data["weather"][0]["description"],
        "icon": data["weather"][0]["icon"]
    }
    return Response(result)
