# The module of EduProstir for student programs.
#
#     from mriya import get_json
#     weather = get_json("https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max")
#     print(weather["daily"]["temperature_2m_max"])
#
# `get_json(url)` reads JSON from an open data service and gives it as dictionaries and lists. Only the
# services of web.ts can be read.
from _mriya_web import get_json

__all__ = ["get_json"]
