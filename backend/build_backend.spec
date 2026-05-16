# -*- mode: python ; coding: utf-8 -*-
# PyInstaller spec — run from backend/: pyinstaller build_backend.spec

from PyInstaller.utils.hooks import collect_data_files, collect_dynamic_libs

try:
    import matplotlib

    matplotlib.font_manager._load_fontmanager()
except Exception:
    pass

block_cipher = None

mediapipe_datas = collect_data_files("mediapipe")
mediapipe_binaries = collect_dynamic_libs("mediapipe")

a = Analysis(
    ['core_only.py'],
    pathex=[],
    binaries=mediapipe_binaries,
    datas=[
        ('global_model.json', '.'),
        ('face_landmarker.task', '.'),
        ('gaze_pipeline.py', '.'),
    ] + mediapipe_datas,
    hiddenimports=[
        'mediapipe',
        'mediapipe.tasks',
        'mediapipe.tasks.python',
        'mediapipe.tasks.python.vision',
        'mediapipe.tasks.core',
        'mediapipe.tasks.c',
        'mediapipe.tasks.c.vision',
        'mediapipe.python',
    ],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=['mpl_font_warmup_hook.py'],
    excludes=[],
    win_no_prefer_redirects=False,
    win_private_assemblies=False,
    cipher=block_cipher,
    noarchive=False,
)

pyz = PYZ(a.pure, a.zipped_data, cipher=block_cipher)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.zipfiles,
    a.datas,
    [],
    name='core_only',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=True,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
