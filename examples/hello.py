"""Run with the project's Python interpreter."""

from platform import python_version


def greet(name: str) -> str:
    return f"你好，{name}！当前 Python 版本为 {python_version()}。"


if __name__ == "__main__":
    print(greet("got"))
