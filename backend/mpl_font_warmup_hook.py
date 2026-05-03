# PyInstaller runtime hook — matplotlib 번들 시 폰트 매니저 선로딩(첫 구동 체감 완화)
try:
    import matplotlib

    matplotlib.font_manager._load_fontmanager()
except Exception:
    pass
