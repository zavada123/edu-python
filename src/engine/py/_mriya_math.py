# The module `math` of student programs (prelude.py puts it into `sys.modules`): the `math` of MicroPython plus
# the functions of CPython that MicroPython does not have.
from math import *
import math as _m


def hypot(*coordinates):
    return _m.sqrt(sum([float(x) * x for x in coordinates]))


def dist(p, q):
    if len(p) != len(q):
        raise ValueError("both points must have the same number of dimensions")
    return hypot(*[a - b for a, b in zip(p, q)])


def _integer(n, name):
    if not isinstance(n, int):
        raise TypeError("'%s' object cannot be interpreted as an integer" % type(n).__name__)
    return n


def gcd(*integers):
    result = 0
    for n in integers:
        a = abs(_integer(n, "gcd"))
        while a:
            result, a = a, result % a
    return result


def lcm(*integers):
    result = 1
    for n in integers:
        n = abs(_integer(n, "lcm"))
        if n == 0:
            return 0
        result = result * n // gcd(result, n)
    return result


def isqrt(n):
    n = _integer(n, "isqrt")
    if n < 0:
        raise ValueError("isqrt() argument must be nonnegative")
    x = int(_m.sqrt(n))
    while x * x > n:
        x -= 1
    while (x + 1) * (x + 1) <= n:
        x += 1
    return x


def perm(n, k=None):
    n = _integer(n, "perm")
    k = n if k is None else _integer(k, "perm")
    if n < 0 or k < 0:
        raise ValueError("n and k must be non-negative integers")
    if k > n:
        return 0
    result = 1
    for i in range(n - k + 1, n + 1):
        result *= i
    return result


def comb(n, k):
    n = _integer(n, "comb")
    k = _integer(k, "comb")
    if n < 0 or k < 0:
        raise ValueError("n and k must be non-negative integers")
    if k > n:
        return 0
    k = min(k, n - k)
    result = 1
    for i in range(1, k + 1):
        result = result * (n - k + i) // i
    return result


def prod(iterable, start=1):
    result = start
    for x in iterable:
        result = result * x
    return result


def fsum(iterable):
    # Kahan summation: closer to CPython than `sum` for many small floats.
    total = 0.0
    error = 0.0
    for x in iterable:
        y = float(x) - error
        t = total + y
        error = (t - total) - y
        total = t
    return total
