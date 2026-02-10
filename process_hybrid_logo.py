import numpy as np
from PIL import Image

def process_hybrid_logo():
    # Source A: Good Icon (Vibrant)
    icon_source_path = "public/images/logo-full.png"
    # Source B: Good Text (Black)
    text_source_path = "public/images/logo-light-mode.png"
    
    output_path = "public/images/logo-light-mode.png" # Overwrite
    
    try:
        # Load Images
        img_icon_src = Image.open(icon_source_path).convert("RGBA")
        img_text_src = Image.open(text_source_path).convert("RGBA")
        
        # 1. EXTRACT ICON from Source A
        # Icon is on the Left. Text is whitespace/white/transparent.
        # Assuming Icon is roughly first 100px?
        # Let's use mask logic again OR simple crop if we know positions.
        # Logo-full is 642x97. Icon is ~60px wide?
        
        icon_data = np.array(img_icon_src)
        # Mask: Keep Vibrant Colors.
        # MaxChannel > 50 AND Saturation > 20?
        # Simpler: Crop the left 20%?
        # Let's crop width 120px.
        icon_crop = img_icon_src.crop((0, 0, 130, img_icon_src.height))
        
        # 2. EXTRACT TEXT from Source B
        # Text is on the Right.
        # Crop from 130px onwards?
        text_crop = img_text_src.crop((120, 0, img_text_src.width, img_text_src.height))
        
        # 3. COMBINE
        # Create new canvas
        total_width = icon_crop.width + text_crop.width
        max_height = max(icon_crop.height, text_crop.height)
        
        new_img = Image.new('RGBA', (total_width, max_height), (0, 0, 0, 0))
        
        # Paste Icon
        # Centered vertically
        y_icon = (max_height - icon_crop.height) // 2
        new_img.paste(icon_crop, (0, y_icon))
        
        # Paste Text (shift left slightly to reduce gap?)
        # Overlap by 10px
        y_text = (max_height - text_crop.height) // 2
        new_img.paste(text_crop, (icon_crop.width - 20, y_text))
        
        # 4. Final Crop to Content
        bbox = new_img.getbbox()
        if bbox:
            new_img = new_img.crop(bbox)
            
        new_img.save(output_path)
        print(f"Successfully created hybrid {output_path}")
        
    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    process_hybrid_logo()
