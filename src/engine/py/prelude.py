# Runs once after the engine loads (engine.ts). `_mriya` is the JS module of the engine.
# `_mriya_run` and `_mriya_event` return the traceback text of an uncaught exception, or an empty string.
import builtins
import io
import json as _json
import random
import sys

import _mriya
from _mriya_web import _NeedData


class _NeedInput(BaseException):
    # BaseException: `except Exception` in student code does not catch it.
    pass


def _tkinter():
    return sys.modules.get("tkinter")


def _input(prompt=""):
    tk = _tkinter()
    if tk is not None and tk._app.waiting:
        # A handler of a window cannot stop for a replay (protocol.ts): the values come from Entry.
        raise RuntimeError("input() doesn't work in a window program after mainloop(): use Entry")
    value = _mriya.next_input(str(prompt))
    if value is None:
        raise _NeedInput()
    return value


builtins.input = _input

# `math` of MicroPython has no `hypot`, `gcd` and some other functions of CPython: `_mriya_math` adds them.
import _mriya_math

sys.modules["math"] = _mriya_math


# Letter case of MicroPython is only for Latin letters, and `str` has no `capitalize`, `title`, `swapcase`.
# The engine changes `s.upper()` in student code to `_mriya_text(s).upper()` (text-case.ts), so Cyrillic works.
def _up(c):
    o = ord(c)
    if 0x61 <= o <= 0x7A or (0xE0 <= o <= 0xFE and o != 0xF7) or 0x430 <= o <= 0x44F:
        return chr(o - 32)
    if 0x450 <= o <= 0x45F:
        return chr(o - 80)
    if (0x460 <= o <= 0x4BF or 0x4D0 <= o <= 0x52F) and o % 2 == 1:
        return chr(o - 1)
    return c


def _low(c):
    o = ord(c)
    if 0x41 <= o <= 0x5A or (0xC0 <= o <= 0xDE and o != 0xD7) or 0x410 <= o <= 0x42F:
        return chr(o + 32)
    if 0x400 <= o <= 0x40F:
        return chr(o + 80)
    if (0x460 <= o <= 0x4BF or 0x4D0 <= o <= 0x52F) and o % 2 == 0:
        return chr(o + 1)
    return c


def _letter(c):
    return c.isalpha() or _up(c) != c or _low(c) != c


class _Text:
    def __init__(self, s):
        self.s = s

    def upper(self):
        return "".join([_up(c) for c in self.s])

    def lower(self):
        return "".join([_low(c) for c in self.s])

    casefold = lower

    def swapcase(self):
        return "".join([_low(c) if _up(c) == c else _up(c) for c in self.s])

    def capitalize(self):
        return _Text(self.s[:1]).upper() + _Text(self.s[1:]).lower()

    def title(self):
        out = []
        after_letter = False
        for c in self.s:
            out.append(_low(c) if after_letter else _up(c))
            after_letter = _letter(c)
        return "".join(out)

    def isupper(self):
        return any([_low(c) != c for c in self.s]) and all([_up(c) == c for c in self.s])

    def islower(self):
        return any([_up(c) != c for c in self.s]) and all([_low(c) == c for c in self.s])

    def isalpha(self):
        return len(self.s) > 0 and all([_letter(c) for c in self.s])

    def isalnum(self):
        return len(self.s) > 0 and all([_letter(c) or c.isdigit() for c in self.s])


def _mriya_text(value):
    return _Text(value) if isinstance(value, str) else value


builtins._mriya_text = _mriya_text

_print = builtins.print


def _value_kind(value):
    # The console colors strings, numbers and True / False / None as the editor does (protocol.ts, `ValueKinds`): `print("10", 10)` shows
    # a string and a number in different colors. bool is an int, so it goes first.
    if value is None or isinstance(value, bool):
        return "constant"
    if isinstance(value, (int, float)):
        return "number"
    if isinstance(value, str):
        return "string"
    return ""


def _text_arg(name, value, default):
    if value is None:
        return default
    if not isinstance(value, str):
        raise TypeError("%s must be None or a string, not %s" % (name, type(value).__name__))
    return value


def _typed_print(*values, sep=" ", end="\n", file=None, flush=False):
    # `flush`: the output goes to the page at once anyway.
    if file is not None and file is not sys.stdout:
        _print(*values, sep=sep, end=end, file=file)
        return
    sep = _text_arg("sep", sep, " ")
    end = _text_arg("end", end, "\n")
    out = sys.stdout
    for i, value in enumerate(values):
        if i > 0:
            out.write(sep)
        shown = str(value)
        kind = _value_kind(value)
        if kind:
            _mriya.value(kind, shown)
        else:
            out.write(shown)
    out.write(end)


builtins.print = _typed_print


def _traceback(error):
    text = io.StringIO()
    sys.print_exception(error, text)
    return text.getvalue()


def _tk_files():
    # A program without `mainloop()` saved a file through `filedialog`: the page offers to download it.
    tk = _tkinter()
    if tk is not None:
        tk._send_files()


def _mriya_run(source, seed):
    random.seed(seed)
    # A new run gets a new turtle and new windows: modules of the previous run are not kept.
    for name in list(sys.modules):
        if name in ("turtle", "tkinter") or name.startswith("tkinter."):
            sys.modules.pop(name)
    scope = {"__name__": "__main__"}
    try:
        exec(compile(source, "main.py", "exec"), scope)
        _tk_files()
        tk = _tkinter()
        if tk is not None and tk._shown_without_mainloop():
            # IDLE keeps such a window open, Python does not: the student adds `mainloop()` (errors.ts).
            return "RuntimeError: the program ended without mainloop(), so its window closed\n"
        return ""
    except (_NeedInput, _NeedData):
        # The engine knows about it: `next_input` or `web` returned None.
        return ""
    except SystemExit:
        return ""
    except BaseException as error:
        tk = _tkinter()
        if tk is not None and isinstance(error, tk._MainLoop):
            # `mainloop()`: the windows wait for the user (`_mriya_waiting`).
            return ""
        if tk is not None and isinstance(error, tk._Ask):
            # A dialog before `mainloop()`: the page asks, then runs the program again with the answer.
            _mriya.tk_ask(_json.dumps(error.spec))
            return ""
        _tk_files()
        return _traceback(error)


def _mriya_check(source):
    # The editor marks syntax errors while the student types: the code is compiled, not run.
    try:
        compile(source, "main.py", "exec")
        return ""
    except SyntaxError as error:
        return _traceback(error)
    except BaseException:
        return ""


def _mriya_event(source):
    # One user action in a window (tk-input.ts). The scope of the program is kept by its functions.
    tk = _tkinter()
    if tk is None:
        return ""
    try:
        tk._dispatch(source)
        return ""
    except _NeedData:
        # A handler asks data from the web: the page gets it and sends the action again (protocol.ts).
        return ""
    except BaseException as error:
        return _traceback(error)


def _mriya_waiting():
    tk = _tkinter()
    return tk is not None and tk._app.waiting and not tk._app.closed
