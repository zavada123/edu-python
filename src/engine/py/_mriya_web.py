# Data from the web for student programs: `from mriya import get_json` (mriya.py).
# The worker has no network. `_mriya.web(url)` gives the answer that the page got for this address
# (JSON: {"t": "body", "body": ...} or {"t": "error", "reason": ...}), or None when the page does not
# have it yet. Then the run stops with `_NeedData`, the page gets the data and runs the program again
# (protocol.ts `NeedData`), as with `input()`. Error texts are Ukrainian: errors.ts shows them as they are.
import json as _json

import _mriya


class _NeedData(BaseException):
    # BaseException: `except Exception` in student code does not catch it.
    pass


def get_json(url):
    if not isinstance(url, str):
        raise TypeError("get_json() wants the address as a string")
    answer = _mriya.web(url)
    if answer is None:
        raise _NeedData()
    data = _json.loads(answer)
    if data["t"] == "error":
        raise OSError(data["reason"])
    try:
        return _json.loads(data["body"])
    except ValueError:
        raise OSError("Сайт відповів не даними JSON. Перевір адресу.")
