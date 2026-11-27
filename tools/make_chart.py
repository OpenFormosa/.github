"""Example OpenFormosa chart: the hero system in its species color, all others in gray.
Numbers come from the BlueMagpie-TTS README (internal held-out test set).
Usage: python make_chart.py <fonts-dir> <out.png>
"""
import sys, pathlib
import matplotlib
matplotlib.use("Agg")
from matplotlib import font_manager
import matplotlib.pyplot as plt

fonts = pathlib.Path(sys.argv[1])
for f in fonts.glob("Noto_Sans_TC*.ttf"):
    font_manager.fontManager.addfont(str(f))
plt.style.use(pathlib.Path(__file__).with_name("openformosa.mplstyle"))

BLUE, MUTED, INK = "#154f83", "#64584c", "#17120d"
rows = [  # (label, CER %, is_hero)
    ("BlueMagpie-TTS（語者向量）", 7.44, True),
    ("BlueMagpie-TTS（參考音檔）", 8.99, True),
    ("參考基準系統", 11.45, False),
]
fig, ax = plt.subplots(figsize=(10, 4.2), dpi=200)
labels = [r[0] for r in rows][::-1]; vals = [r[1] for r in rows][::-1]
colors = [BLUE if r[2] else "#b9ad9f" for r in rows][::-1]
bars = ax.barh(labels, vals, color=colors, height=0.56)
for b, v, c in zip(bars, vals, colors):
    ax.text(v + 0.2, b.get_y() + b.get_height() / 2, f"{v:.2f}%", va="center",
            fontsize=15, fontweight="bold", color=BLUE if c == BLUE else MUTED)
ax.set_xlim(0, 13.5); ax.set_xticks([])
ax.spines["bottom"].set_visible(False)
ax.axvline(0, color=INK, lw=1.2)
fig.text(0.015, 0.93, "用語者向量時，BlueMagpie-TTS 唸錯的字少了約三分之一", fontsize=20, fontweight="bold", color=INK)
fig.text(0.015, 0.85, "字元錯誤率 CER，越低越好。同一份內部保留測試集，合成語音以 ASR 轉寫後與原文比對。",
         fontsize=12.5, color=MUTED)
fig.subplots_adjust(left=0.3, right=0.97, top=0.78, bottom=0.06)
fig.savefig(sys.argv[2]); print("wrote", sys.argv[2])
