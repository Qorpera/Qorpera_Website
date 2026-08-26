from pathlib import Path

from PIL import Image, ImageDraw


root = Path(__file__).resolve().parent
source_path = Path(r"C:\Users\jonas\AppData\Local\Temp\codex-clipboard-3aaf7309-fdb3-441c-a9e1-287b14fb82a7.png")
prototype_path = root / "prototype-hero-tall-viewport.png"
output_path = root / "hero-height-comparison.png"

target_height = 720
gap = 22
label_height = 42

source = Image.open(source_path).convert("RGB")
prototype = Image.open(prototype_path).convert("RGB")
prototype_crop_height = round(prototype.width * source.height / source.width)
prototype = prototype.crop((0, 0, prototype.width, min(prototype.height, prototype_crop_height)))


def fit_height(image: Image.Image) -> Image.Image:
    width = round(image.width * target_height / image.height)
    return image.resize((width, target_height), Image.Resampling.LANCZOS)


source = fit_height(source)
prototype = fit_height(prototype)
canvas = Image.new("RGB", (source.width + prototype.width + gap, target_height + label_height), "#e7e5df")
draw = ImageDraw.Draw(canvas)
draw.text((12, 13), "REFERENCE HEIGHT", fill="#111111")
draw.text((source.width + gap + 12, 13), "REVISED TALL VIEWPORT", fill="#111111")
canvas.paste(source, (0, label_height))
canvas.paste(prototype, (source.width + gap, label_height))
canvas.save(output_path)
