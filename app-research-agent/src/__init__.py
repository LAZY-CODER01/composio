# src/__init__.py — package init with Python 3.9 typing compatibility
import sys
import typing

if sys.version_info < (3, 10):
    try:
        import typing_extensions
        if not hasattr(typing, "TypeAlias"):
            typing.TypeAlias = typing_extensions.TypeAlias
    except ImportError:
        pass
